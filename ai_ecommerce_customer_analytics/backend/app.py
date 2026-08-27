from fastapi import FastAPI, HTTPException
import pandas as pd
from ai_model import predict_customer
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path

app = FastAPI(title="AI E-Commerce Customer Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_PATH = Path(__file__).resolve().parents[1] / "outputs" / "customer_data.csv"


@app.get("/")
def home():
    return {
        "message": "AI E-Commerce Customer Analytics API is running"
    }


@app.get("/customers")
def get_customers():
    df = pd.read_csv(DATA_PATH)
    return df.to_dict(orient="records")


@app.get("/summary")
def get_summary():
    df = pd.read_csv(DATA_PATH)

    return {
        "total_customers": int(len(df)),
        "total_revenue": float(df["total_spend"].sum()),
        "average_order_value": float(df["avg_order_value"].mean()),
        "churned_customers": int(df["churned"].sum())
    }


@app.get("/segments")
def get_segments():
    df = pd.read_csv(DATA_PATH)

    result = df[
        [
            "customer_id",
            "last_purchase_days",
            "orders",
            "total_spend"
        ]
    ].copy()

    result["recency"] = result["last_purchase_days"]
    result["frequency"] = result["orders"]
    result["monetary"] = result["total_spend"]

    result["segment"] = "Regular"

    result.loc[
        (result["recency"] <= 30) &
        (result["frequency"] >= 5) &
        (result["monetary"] >= 5000),
        "segment"
    ] = "VIP"

    result.loc[
        result["recency"] > 90,
        "segment"
    ] = "At Risk"

    result.loc[
        result["recency"] > 180,
        "segment"
    ] = "Churn Risk"

    return result.to_dict(orient="records")


@app.post("/predict")
def predict(data: dict):
    return predict_customer(data)


@app.get("/predict/{customer_id}")
def predict_by_customer(customer_id: int):
    df = pd.read_csv(DATA_PATH)

    customer = df[df["customer_id"] == customer_id]

    if customer.empty:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    data = customer.iloc[0].to_dict()

    prediction = predict_customer(data)

    return {
        "customer_id": int(customer_id),
        "churn_probability": prediction["churn_probability"],
        "risk_level": prediction["risk_level"]
    }


@app.get("/customer/{customer_id}")
def get_customer_by_id(customer_id: int):
    df = pd.read_csv(DATA_PATH)

    customer = df[df["customer_id"] == customer_id]

    if customer.empty:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    return customer.iloc[0].to_dict()