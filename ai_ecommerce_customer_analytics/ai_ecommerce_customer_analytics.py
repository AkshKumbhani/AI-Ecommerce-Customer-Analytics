"""
AI E-commerce Customer Analytics
Starter project for a portfolio.

Run:
    pip install pandas numpy scikit-learn matplotlib
    python ai_ecommerce_customer_analytics.py

Outputs are written to ./outputs/
"""

from pathlib import Path
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score

RANDOM_STATE = 42
OUT = Path("outputs")
OUT.mkdir(exist_ok=True)

rng = np.random.default_rng(RANDOM_STATE)

# -----------------------------
# 1. Create realistic sample data
# -----------------------------
n = 2500
customer_ids = np.arange(10001, 10001 + n)

customers = pd.DataFrame({
    "customer_id": customer_ids,
    "age": rng.integers(18, 65, n),
    "city": rng.choice(
        ["Ahmedabad", "Mumbai", "Bengaluru", "Delhi", "Pune", "Hyderabad"],
        n
    ),
    "device": rng.choice(["Mobile", "Desktop", "Tablet"], n, p=[0.62, 0.30, 0.08]),
    "acquisition_channel": rng.choice(
        ["Organic", "Google Ads", "Meta Ads", "Referral", "Email"],
        n,
        p=[0.25, 0.25, 0.20, 0.15, 0.15]
    ),
    "orders": rng.poisson(4, n) + 1,
    "avg_order_value": np.round(rng.normal(1800, 500, n).clip(400, 5000), 2),
    "support_tickets": rng.poisson(1.2, n),
})

customers["total_spend"] = np.round(
    customers["orders"] * customers["avg_order_value"], 2
)

customers["last_purchase_days"] = np.round(
    rng.gamma(shape=2.2, scale=35, size=n).clip(1, 240), 0
).astype(int)

# A synthetic target created from business-like signals.
logit = (
    -2.2
    + 0.018 * customers["last_purchase_days"]
    + 0.22 * customers["support_tickets"]
    - 0.18 * customers["orders"]
)
prob = 1 / (1 + np.exp(-logit))
customers["churned"] = rng.binomial(1, prob)

customers.to_csv(OUT / "customer_data.csv", index=False)

# -----------------------------
# 2. Data quality checks
# -----------------------------
df = pd.read_csv(OUT / "customer_data.csv")
df = df.drop_duplicates()
df["avg_order_value"] = df["avg_order_value"].fillna(df["avg_order_value"].median())
df["support_tickets"] = df["support_tickets"].fillna(0)

quality = pd.DataFrame({
    "metric": ["rows", "columns", "duplicate_rows", "missing_cells"],
    "value": [
        len(df),
        df.shape[1],
        df.duplicated().sum(),
        int(df.isna().sum().sum())
    ]
})
quality.to_csv(OUT / "data_quality_report.csv", index=False)

# -----------------------------
# 3. RFM-style customer segmentation
# -----------------------------
df["frequency"] = df["orders"]
df["monetary"] = df["total_spend"]
df["recency"] = df["last_purchase_days"]

df["R_score"] = pd.qcut(df["recency"], 4, labels=[4, 3, 2, 1], duplicates="drop").astype(int)
df["F_score"] = pd.qcut(df["frequency"].rank(method="first"), 4, labels=[1, 2, 3, 4]).astype(int)
df["M_score"] = pd.qcut(df["monetary"].rank(method="first"), 4, labels=[1, 2, 3, 4]).astype(int)

df["rfm_score"] = df["R_score"] + df["F_score"] + df["M_score"]

def segment(score):
    if score >= 10:
        return "Champions"
    if score >= 8:
        return "Loyal Customers"
    if score >= 6:
        return "Potential Loyalists"
    if score >= 4:
        return "At Risk"
    return "Needs Attention"

df["segment"] = df["rfm_score"].apply(segment)

segment_summary = (
    df.groupby("segment", as_index=False)
      .agg(
          customers=("customer_id", "count"),
          revenue=("total_spend", "sum"),
          avg_order_value=("avg_order_value", "mean"),
          avg_recency_days=("recency", "mean"),
          churn_rate=("churned", "mean")
      )
)
segment_summary["churn_rate"] = segment_summary["churn_rate"] * 100
segment_summary.to_csv(OUT / "customer_segments.csv", index=False)

# -----------------------------
# 4. AI/ML churn prediction
# -----------------------------
features = [
    "age", "device", "acquisition_channel", "orders",
    "avg_order_value", "support_tickets", "total_spend",
    "last_purchase_days"
]
target = "churned"

X = df[features]
y = df[target]

categorical = ["device", "acquisition_channel"]
numeric = [c for c in features if c not in categorical]

preprocessor = ColumnTransformer([
    ("num", StandardScaler(), numeric),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
])

model = RandomForestClassifier(
    n_estimators=250,
    random_state=RANDOM_STATE,
    class_weight="balanced"
)

pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", model)
])

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=RANDOM_STATE, stratify=y
)

pipeline.fit(X_train, y_train)

pred = pipeline.predict(X_test)
proba = pipeline.predict_proba(X_test)[:, 1]

print("\nClassification Report")
print(classification_report(y_test, pred))
print(f"ROC-AUC: {roc_auc_score(y_test, proba):.3f}")

# Score all customers for prioritised retention.
df["churn_probability"] = pipeline.predict_proba(df[features])[:, 1]
df["retention_priority"] = pd.cut(
    df["churn_probability"],
    bins=[-0.01, 0.35, 0.65, 1.01],
    labels=["Low", "Medium", "High"]
)

priority = (
    df.sort_values(["retention_priority", "churn_probability"], ascending=[True, False])
      [["customer_id", "segment", "churn_probability", "retention_priority",
        "total_spend", "last_purchase_days", "support_tickets"]]
)
priority.to_csv(OUT / "retention_priority.csv", index=False)

# -----------------------------
# 5. Business KPI summary
# -----------------------------
kpis = pd.DataFrame({
    "kpi": [
        "Customers",
        "Revenue",
        "Average Order Value",
        "Average Orders / Customer",
        "Churn Rate",
        "High-Risk Customers"
    ],
    "value": [
        len(df),
        round(df["total_spend"].sum(), 2),
        round(df["avg_order_value"].mean(), 2),
        round(df["orders"].mean(), 2),
        round(df["churned"].mean() * 100, 2),
        int((df["retention_priority"] == "High").sum())
    ]
})
kpis.to_csv(OUT / "kpi_summary.csv", index=False)

print("\nProject completed.")
print(f"Outputs saved to: {OUT.resolve()}")
print("\nRecommended Power BI pages:")
print("1. Executive KPI Dashboard")
print("2. Customer Segmentation / RFM")
print("3. Churn & Retention")
print("4. Acquisition Channel Performance")
