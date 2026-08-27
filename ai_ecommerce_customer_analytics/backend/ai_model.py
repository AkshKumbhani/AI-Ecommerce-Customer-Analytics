import pandas as pd
from pathlib import Path
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

DATA_PATH = Path(__file__).resolve().parents[1] / "outputs" / "customer_data.csv"

df = pd.read_csv(DATA_PATH)

features = [
    "age",
    "device",
    "acquisition_channel",
    "orders",
    "avg_order_value",
    "support_tickets",
    "total_spend",
    "last_purchase_days"
]

X = df[features]
y = df["churned"]

numeric_features = [
    "age",
    "orders",
    "avg_order_value",
    "support_tickets",
    "total_spend",
    "last_purchase_days"
]

categorical_features = [
    "device",
    "acquisition_channel"
]

preprocessor = ColumnTransformer(
    transformers=[
        ("num", "passthrough", numeric_features),
        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features)
    ]
)

model = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        ("classifier", LogisticRegression(max_iter=1000))
    ]
)

model.fit(X, y)


def predict_customer(customer):
    data = pd.DataFrame([customer])

    probability = model.predict_proba(data)[0][1]

    if probability >= 0.70:
        risk = "High"
    elif probability >= 0.40:
        risk = "Medium"
    else:
        risk = "Low"

    return {
        "churn_probability": round(float(probability), 4),
        "risk_level": risk
    }