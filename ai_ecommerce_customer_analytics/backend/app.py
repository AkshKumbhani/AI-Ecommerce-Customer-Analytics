from pathlib import Path
from typing import Optional
import json
import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from schemas import PredictCustomerRequest, WhatIfSimulationRequest, CopilotQueryRequest
from ai_model import (
    MODEL_EVAL,
    load_customers_df,
    predict_customer,
    run_whatif_simulation,
    execute_copilot_query,
)
from etl_pipeline import OUT_DIR

FRONTEND_BUNDLE_PATH = (
    Path(__file__).resolve().parents[1] / "frontend" / "src" / "data" / "analytics_bundle.json"
)

app = FastAPI(
    title="CustomerPulse AI - E-Commerce Analytics & Churn Inference API",
    description="Production ML inference, cohort analytics, drift monitoring, and simulation microservice.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
@app.get("/health")
def health_check():
    df = load_customers_df("All")
    return {
        "status": "healthy",
        "service": "CustomerPulse AI FastAPI Engine",
        "version": "2.0.0",
        "champion_model": MODEL_EVAL["champion_key"],
        "indexed_customers": int(len(df)),
        "test_roc_auc": next(
            m["rocAuc"] for m in MODEL_EVAL["models"] if m["key"] == MODEL_EVAL["champion_key"]
        ),
    }


@app.get("/api/v1/bootstrap")
def get_bootstrap_bundle():
    """Returns full synchronized analytics snapshot from Python artifacts."""
    if FRONTEND_BUNDLE_PATH.exists():
        with open(FRONTEND_BUNDLE_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    raise HTTPException(status_code=404, detail="Analytics bundle not generated yet.")


@app.get("/customers")
@app.get("/api/v1/customers")
def get_customers(
    region: str = Query(default="All"),
    segment: str = Query(default="All"),
    channel: str = Query(default="All"),
    search: str = Query(default=""),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=50, ge=1, le=3000),
):
    df = load_customers_df(region)
    if segment != "All":
        df = df[df["segment"] == segment]
    if channel != "All":
        df = df[df["acquisition_channel"] == channel]
    if search.strip():
        q = search.strip().lower()
        df = df[
            df["name"].str.lower().str.contains(q, na=False)
            | df["city"].str.lower().str.contains(q, na=False)
            | df["customer_id"].astype(str).str.contains(q, na=False)
        ]

    total = len(df)
    start = (page - 1) * limit
    page_df = df.iloc[start : start + limit]
    return {
        "total": int(total),
        "page": page,
        "limit": limit,
        "records": page_df.to_dict(orient="records"),
    }


@app.get("/summary")
@app.get("/api/v1/summary")
def get_summary(region: str = Query(default="All")):
    df = load_customers_df(region)
    cohort_path = OUT_DIR / "cohort_retention.csv"
    cohorts = pd.read_csv(cohort_path).to_dict(orient="records") if cohort_path.exists() else []
    return {
        "total_customers": int(len(df)),
        "total_revenue": round(float(df["total_spend"].sum()), 2),
        "average_order_value": round(float(df["avg_order_value"].mean()), 2),
        "churn_rate_pct": round(float(df["churned"].mean() * 100), 2),
        "cohort_retention": cohorts,
    }


@app.get("/segments")
@app.get("/api/v1/segments")
def get_segments(region: str = Query(default="All")):
    df = load_customers_df(region)
    seg = (
        df.groupby("segment", as_index=False)
        .agg(
            customers=("customer_id", "count"),
            revenue=("total_spend", "sum"),
            avg_order_value=("avg_order_value", "mean"),
            churn_rate=("churned", "mean"),
        )
    )
    seg["churn_rate"] = (seg["churn_rate"] * 100).round(2)
    return seg.to_dict(orient="records")


@app.get("/api/v1/models/governance")
def get_model_governance():
    quality_path = OUT_DIR / "data_quality_report.csv"
    quality = pd.read_csv(quality_path).to_dict(orient="records") if quality_path.exists() else []
    return {
        **MODEL_EVAL,
        "quality_checks": quality,
    }


@app.post("/predict")
@app.post("/api/v1/predict")
def predict(payload: PredictCustomerRequest):
    return predict_customer(payload.model_dump())


@app.get("/predict/{customer_id}")
@app.get("/api/v1/predict/{customer_id}")
def predict_by_customer(customer_id: int):
    df = load_customers_df("All")
    match = df[df["customer_id"] == customer_id]
    if match.empty:
        raise HTTPException(status_code=404, detail="Customer not found")
    row = match.iloc[0].to_dict()
    prediction = predict_customer(row)
    return {"customer_id": int(customer_id), "name": row.get("name"), **prediction}


@app.post("/api/v1/simulate")
def simulate_retention(payload: WhatIfSimulationRequest):
    df = load_customers_df(payload.region or "All")
    return run_whatif_simulation(df, payload.discount_pct, payload.support_reduction_hrs)


@app.post("/api/v1/copilot/query")
def query_copilot(payload: CopilotQueryRequest):
    df = load_customers_df(payload.region or "All")
    return execute_copilot_query(df, payload.query)
