"""
Production ML Training, Benchmarking, Drift Monitoring & Explainability Pipeline
Trains and evaluates 3 real Scikit-Learn architectures with 5-Fold Stratified CV:
  1. HistGradientBoostingClassifier (Champion)
  2. RandomForestClassifier (Ensemble Challenger)
  3. LogisticRegression (Interpretable Linear Baseline)

Exports:
  - backend/artifacts/churn_model.joblib
  - backend/artifacts/model_evaluation.json
  - frontend/src/data/analytics_bundle.json
"""

from pathlib import Path
import json
import joblib
import numpy as np
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.inspection import permutation_importance
from sklearn.metrics import (
    accuracy_score,
    roc_auc_score,
    average_precision_score,
    precision_score,
    recall_score,
    f1_score,
    log_loss,
    brier_score_loss,
    confusion_matrix,
    roc_curve,
)

from etl_pipeline import run_etl, BASE_DIR, OUT_DIR

RANDOM_STATE = 42
ARTIFACTS_DIR = Path(__file__).resolve().parent / "artifacts"
ARTIFACTS_DIR.mkdir(exist_ok=True)
FRONTEND_DATA_DIR = BASE_DIR / "frontend" / "src" / "data"
FRONTEND_DATA_DIR.mkdir(parents=True, exist_ok=True)

NUMERIC_FEATURES = [
    "age",
    "orders",
    "avg_order_value",
    "support_tickets",
    "total_spend",
    "last_purchase_days",
    "nps_score",
    "app_sessions_30d",
    "cart_abandonment_rate",
]

CATEGORICAL_FEATURES = ["device", "acquisition_channel", "region"]
ALL_FEATURES = NUMERIC_FEATURES + CATEGORICAL_FEATURES


def compute_psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float:
    """Population Stability Index (PSI) between baseline and recent distributions."""
    quantiles = np.linspace(0, 100, bins + 1)
    breaks = np.unique(np.percentile(expected, quantiles))
    if len(breaks) < 3:
        return 0.0
    breaks[0] = -np.inf
    breaks[-1] = np.inf

    exp_counts, _ = np.histogram(expected, bins=breaks)
    act_counts, _ = np.histogram(actual, bins=breaks)

    exp_pct = np.clip(exp_counts / max(1, len(expected)), 1e-4, 1.0)
    act_pct = np.clip(act_counts / max(1, len(actual)), 1e-4, 1.0)
    psi = np.sum((act_pct - exp_pct) * np.log(act_pct / exp_pct))
    return round(float(psi), 4)


def make_preprocessor():
    return ColumnTransformer(
        transformers=[
            ("num", StandardScaler(), NUMERIC_FEATURES),
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), CATEGORICAL_FEATURES),
        ]
    )


def sample_roc_curve(y_true, y_prob, n_points: int = 24) -> list:
    fpr, tpr, _ = roc_curve(y_true, y_prob)
    idx = np.linspace(0, len(fpr) - 1, min(n_points, len(fpr)), dtype=int)
    return [{"fpr": round(float(fpr[i]), 3), "tpr": round(float(tpr[i]), 3)} for i in idx]


def compute_local_attributions(row: dict, lr_pipeline: Pipeline) -> list:
    """
    Computes exact additive log-odds feature attributions relative to population mean
    using the fitted StandardScaler + LogisticRegression pipeline.
    """
    pre = lr_pipeline.named_steps["preprocessor"]
    clf = lr_pipeline.named_steps["model"]
    scaler = pre.named_transformers_["num"]
    ohe = pre.named_transformers_["cat"]

    coefs = clf.coef_[0]
    num_coefs = coefs[: len(NUMERIC_FEATURES)]
    cat_coefs = coefs[len(NUMERIC_FEATURES) :]
    cat_names = ohe.get_feature_names_out(CATEGORICAL_FEATURES)

    means = scaler.mean_
    scales = scaler.scale_

    readable_labels = {
        "last_purchase_days": f"Recency Gap ({int(row['last_purchase_days'])}d since order)",
        "support_tickets": f"Support Friction ({int(row['support_tickets'])} tickets)",
        "orders": f"Order Frequency ({int(row['orders'])} orders)",
        "avg_order_value": f"Avg Order Value (${round(float(row['avg_order_value']))})",
        "total_spend": f"Lifetime Spend (${round(float(row['total_spend'])):,})",
        "nps_score": f"Customer NPS ({int(row['nps_score'])}/10)",
        "app_sessions_30d": f"30d App Sessions ({int(row['app_sessions_30d'])})",
        "cart_abandonment_rate": f"Cart Abandonment ({int(row['cart_abandonment_rate'])}%)",
        "age": f"Customer Age ({int(row['age'])}y)",
    }

    contributions = []
    for i, feat in enumerate(NUMERIC_FEATURES):
        z = (float(row[feat]) - means[i]) / (scales[i] if scales[i] != 0 else 1.0)
        contrib = float(z * num_coefs[i])
        contributions.append({
            "feature": feat,
            "factor": readable_labels.get(feat, feat),
            "log_odds": round(contrib, 3),
            "impact_pts": round(contrib * 22, 1),  # approximate probability percentage-point shift
            "positive": contrib < 0,  # negative churn log-odds means retention-positive
        })

    # Group categorical contribution cleanly
    row_cat_df = pd.DataFrame([{c: row[c] for c in CATEGORICAL_FEATURES}])
    cat_vec = ohe.transform(row_cat_df)[0]
    cat_total = float(np.dot(cat_vec, cat_coefs))
    contributions.append({
        "feature": "channel_device",
        "factor": f"Channel/Device ({row['acquisition_channel']} / {row['device']})",
        "log_odds": round(cat_total, 3),
        "impact_pts": round(cat_total * 22, 1),
        "positive": cat_total < 0,
    })

    # Sort by absolute magnitude and return top 4 drivers
    contributions.sort(key=lambda x: abs(x["log_odds"]), reverse=True)
    return contributions[:4]


def train_and_export() -> dict:
    etl_out = run_etl()
    df = etl_out["df"].copy()

    X = df[ALL_FEATURES]
    y = df["churned"].astype(int)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=RANDOM_STATE, stratify=y
    )

    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=RANDOM_STATE)

    model_specs = [
        (
            "hist_gb",
            "HistGradientBoosting",
            "Histogram Gradient Boosted Trees",
            HistGradientBoostingClassifier(
                max_iter=90,
                learning_rate=0.04,
                max_depth=3,
                min_samples_leaf=45,
                l2_regularization=5.0,
                class_weight="balanced",
                random_state=RANDOM_STATE,
            ),
        ),
        (
            "random_forest",
            "Random Forest Ensemble",
            "Bagged Decision Trees (200 Estimators)",
            RandomForestClassifier(
                n_estimators=200,
                max_depth=6,
                min_samples_leaf=14,
                class_weight="balanced_subsample",
                random_state=RANDOM_STATE,
                n_jobs=-1,
            ),
        ),
        (
            "logistic_regression",
            "Logistic Regression",
            "L2-Regularized Generalized Linear Model",
            LogisticRegression(
                max_iter=1500,
                C=0.5,
                class_weight="balanced",
                random_state=RANDOM_STATE,
            ),
        ),
    ]

    trained_pipelines = {}
    benchmark_results = []

    for key, display_name, model_type, estimator in model_specs:
        pipe = Pipeline([
            ("preprocessor", make_preprocessor()),
            ("model", estimator),
        ])

        cv_scores = cross_val_score(pipe, X_train, y_train, cv=cv, scoring="roc_auc")
        pipe.fit(X_train, y_train)
        trained_pipelines[key] = pipe

        y_prob = pipe.predict_proba(X_test)[:, 1]
        y_pred = (y_prob >= 0.50).astype(int)
        cm = confusion_matrix(y_test, y_pred)
        tn, fp, fn, tp = [int(v) for v in cm.ravel()]

        # Real permutation importance on holdout set
        perm = permutation_importance(
            pipe, X_test, y_test, n_repeats=8, random_state=RANDOM_STATE, scoring="roc_auc"
        )
        raw_imp = np.maximum(0, perm.importances_mean)
        total_imp = raw_imp.sum() if raw_imp.sum() > 0 else 1.0
        norm_imp = (raw_imp / total_imp) * 100.0

        feat_weights = sorted(
            [
                {"feature": f, "weight": round(float(w), 1)}
                for f, w in zip(ALL_FEATURES, norm_imp)
            ],
            key=lambda x: x["weight"],
            reverse=True,
        )[:7]

        benchmark_results.append({
            "key": key,
            "name": display_name,
            "type": model_type,
            "status": "Evaluated Candidate",
            "accuracy": round(float(accuracy_score(y_test, y_pred) * 100), 1),
            "rocAuc": round(float(roc_auc_score(y_test, y_prob)), 3),
            "prAuc": round(float(average_precision_score(y_test, y_prob)), 3),
            "cvRocMean": round(float(cv_scores.mean()), 3),
            "cvRocStd": round(float(cv_scores.std()), 3),
            "precision": round(float(precision_score(y_test, y_pred, zero_division=0) * 100), 1),
            "recall": round(float(recall_score(y_test, y_pred, zero_division=0) * 100), 1),
            "f1Score": round(float(f1_score(y_test, y_pred, zero_division=0)), 3),
            "logLoss": round(float(log_loss(y_test, y_prob)), 3),
            "brierScore": round(float(brier_score_loss(y_test, y_prob)), 3),
            "confusionMatrix": {"tn": tn, "fp": fp, "fn": fn, "tp": tp},
            "rocCurve": sample_roc_curve(y_test, y_prob),
            "featureWeights": feat_weights,
            "testSamples": int(len(y_test)),
        })

    # Choose champion dynamically by ROC-AUC on holdout
    champion_meta = max(benchmark_results, key=lambda m: m["rocAuc"])
    for m in benchmark_results:
        if m["key"] == champion_meta["key"]:
            m["status"] = "Production Champion"
        elif m["key"] == "logistic_regression":
            m["status"] = "Interpretable Baseline"
        else:
            m["status"] = "Shadow Challenger"
    champion_pipe = trained_pipelines[champion_meta["key"]]
    lr_pipe = trained_pipelines["logistic_regression"]

    # Compute PSI Drift across baseline cohorts (Jan-Mar) vs recent cohorts (Apr-Jun)
    early_df = df[df["signup_cohort"].isin(["2026-01", "2026-02", "2026-03"])]
    recent_df = df[df["signup_cohort"].isin(["2026-04", "2026-05", "2026-06"])]
    drift_monitor = []
    for col in ["last_purchase_days", "orders", "avg_order_value", "support_tickets", "cart_abandonment_rate"]:
        psi_val = compute_psi(early_df[col].values, recent_df[col].values)
        drift_status = "Stable" if psi_val < 0.1 else ("Monitor" if psi_val < 0.25 else "Drift Alert")
        drift_monitor.append({
            "feature": col,
            "psi": psi_val,
            "baseline_mean": round(float(early_df[col].mean()), 2),
            "recent_mean": round(float(recent_df[col].mean()), 2),
            "status": drift_status,
        })

    # Extract transparent LogisticRegression scoring parameters for client-side live sandbox mirror
    lr_pre = lr_pipe.named_steps["preprocessor"]
    lr_clf = lr_pipe.named_steps["model"]
    lr_scaler = lr_pre.named_transformers_["num"]
    lr_ohe = lr_pre.named_transformers_["cat"]
    lr_cat_names = list(lr_ohe.get_feature_names_out(CATEGORICAL_FEATURES))

    scoring_weights = {
        "intercept": round(float(lr_clf.intercept_[0]), 6),
        "numeric_features": NUMERIC_FEATURES,
        "numeric_means": [round(float(v), 4) for v in lr_scaler.mean_],
        "numeric_scales": [round(float(v), 4) for v in lr_scaler.scale_],
        "numeric_coefs": [round(float(v), 6) for v in lr_clf.coef_[0][: len(NUMERIC_FEATURES)]],
        "categorical_coefs": {
            name: round(float(val), 6)
            for name, val in zip(lr_cat_names, lr_clf.coef_[0][len(NUMERIC_FEATURES) :])
        },
    }

    # Score all 3,000 customers with the Champion model
    all_probs = champion_pipe.predict_proba(df[ALL_FEATURES])[:, 1]
    df["churn_probability"] = np.round(all_probs * 100).astype(int)
    df["risk_level"] = np.where(
        df["churn_probability"] >= 70,
        "Critical Churn",
        np.where(df["churn_probability"] >= 45, "Medium Risk", "Low Risk"),
    )
    # 12-month LTV forecast adjusted by survival probability & gross spend momentum
    df["predicted_ltv_12m"] = np.round(
        df["total_spend"] * (1.0 + (1.0 - all_probs) * 0.85) * np.where(df["orders"] >= 5, 1.15, 0.95)
    ).astype(int)

    # Save priority list & KPI summary CSVs
    retention_priority = df[
        ["customer_id", "name", "city", "region", "segment", "churn_probability", "risk_level", "total_spend", "predicted_ltv_12m", "last_purchase_days", "support_tickets"]
    ].sort_values(["churn_probability", "predicted_ltv_12m"], ascending=[False, False])
    retention_priority.to_csv(OUT_DIR / "retention_priority.csv", index=False)

    kpis_csv = pd.DataFrame({
        "kpi": [
            "Total Customers",
            "Annual Gross Revenue",
            "Projected 12M LTV",
            "Average Order Value",
            "Observed Churn Rate (%)",
            "High-Risk Accounts (>=50%)",
            "Champion Model ROC-AUC",
        ],
        "value": [
            len(df),
            round(float(df["total_spend"].sum()), 2),
            round(float(df["predicted_ltv_12m"].sum()), 2),
            round(float(df["avg_order_value"].mean()), 2),
            round(float(df["churned"].mean() * 100), 2),
            int((df["churn_probability"] >= 50).sum()),
            champion_meta["rocAuc"],
        ],
    })
    kpis_csv.to_csv(OUT_DIR / "kpi_summary.csv", index=False)

    # Save Joblib model bundle for FastAPI
    joblib.dump(
        {
            "champion_key": champion_meta["key"],
            "champion_pipeline": champion_pipe,
            "lr_pipeline": lr_pipe,
            "all_pipelines": trained_pipelines,
            "features": ALL_FEATURES,
        },
        ARTIFACTS_DIR / "churn_model.joblib",
    )

    eval_payload = {
        "champion_key": champion_meta["key"],
        "train_samples": int(len(X_train)),
        "test_samples": int(len(X_test)),
        "total_records": int(len(df)),
        "models": benchmark_results,
        "drift_monitor": drift_monitor,
        "scoring_weights": scoring_weights,
    }
    with open(ARTIFACTS_DIR / "model_evaluation.json", "w", encoding="utf-8") as f:
        json.dump(eval_payload, f, indent=2)

    # Build clean customer records list with real per-customer local attributions
    records_dict = df.to_dict(orient="records")
    customer_export = []
    for row in records_dict:
        prob = int(row["churn_probability"])
        attributions = compute_local_attributions(row, lr_pipe)
        if prob >= 70:
            action = "High-Priority Win-Back: Trigger automated 15% courtesy credit + fast-track support SLA resolution (<4h)."
        elif prob >= 45:
            action = "Lifecycle Nurturing: Send personalized category re-engagement digest & free express shipping perk."
        else:
            action = "Retention Upsell: Enroll in VIP early-access tier & recommend high-margin complementary bundles."

        customer_export.append({
            "id": int(row["customer_id"]),
            "name": row["name"],
            "email": row["email"],
            "city": row["city"],
            "country": row["country"],
            "region": row["region"],
            "age": int(row["age"]),
            "total_spend": round(float(row["total_spend"]), 2),
            "orders": int(row["orders"]),
            "avg_order_value": round(float(row["avg_order_value"]), 2),
            "last_purchase_days": int(row["last_purchase_days"]),
            "acquisition_channel": row["acquisition_channel"],
            "device": row["device"],
            "payment_method": row["payment_method"],
            "churned": int(row["churned"]),
            "support_tickets": int(row["support_tickets"]),
            "nps_score": int(row["nps_score"]),
            "app_sessions_last_30d": int(row["app_sessions_30d"]),
            "cart_abandonment_rate": int(row["cart_abandonment_rate"]),
            "gross_margin_pct": float(row["gross_margin_pct"]),
            "signup_cohort": row["signup_cohort"],
            "segment": row["segment"],
            "predicted_ltv_12m": int(row["predicted_ltv_12m"]),
            "churn_probability": prob,
            "risk_level": row["risk_level"],
            "top_factors": [
                {
                    "factor": a["factor"],
                    "impact": f"{'+' if a['impact_pts'] > 0 else ''}{a['impact_pts']} pts",
                    "impact_pts": a["impact_pts"],
                    "positive": a["positive"],
                }
                for a in attributions
            ],
            "ai_recommended_action": action,
        })

    # Export unified static snapshot bundle for Vercel / offline FastAPI fallback
    frontend_bundle = {
        "metadata": {
            "generated_at": pd.Timestamp.now("UTC").isoformat(),
            "dataset_rows": len(customer_export),
            "india_rows": int((df["region"] == "India").sum()),
            "global_rows": int((df["region"] != "India").sum()),
            "champion_model": champion_meta["name"],
        },
        "quality_checks": etl_out["quality_checks"],
        "cohort_retention": etl_out["cohort_retention"],
        "model_governance": eval_payload,
        "customers": customer_export,
    }

    with open(FRONTEND_DATA_DIR / "analytics_bundle.json", "w", encoding="utf-8") as f:
        json.dump(frontend_bundle, f, separators=(",", ":"))

    return eval_payload


if __name__ == "__main__":
    summary = train_and_export()
    print("ML Pipeline completed successfully.")
    for m in summary["models"]:
        print(
            f" - {m['name']}: Accuracy={m['accuracy']}% | ROC-AUC={m['rocAuc']} "
            f"(5-Fold CV: {m['cvRocMean']} ± {m['cvRocStd']}) | F1={m['f1Score']}"
        )
