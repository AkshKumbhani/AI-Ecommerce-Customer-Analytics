# CustomerPulse AI — End-to-End Customer Churn ML & Revenue Intelligence Platform

[![CI Pipeline](https://github.com/AkshKumbhani/AI-Ecommerce-Customer-Analytics/actions/workflows/ci.yml/badge.svg)](https://github.com/AkshKumbhani/AI-Ecommerce-Customer-Analytics/actions/workflows/ci.yml)
[![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-2563eb?logo=react)](https://ai-ecommerce-customer-analytics.vercel.app)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Pydantic-059669?logo=fastapi)](https://fastapi.tiangolo.com/)
[![ML](https://img.shields.io/badge/ML-Scikit--Learn%20Pipeline-f59e0b?logo=scikit-learn)](https://scikit-learn.org/)

> **Live Interactive Workbench:** [https://ai-ecommerce-customer-analytics.vercel.app](https://ai-ecommerce-customer-analytics.vercel.app)

---

## 🎯 Executive Summary

**CustomerPulse AI** is a full-stack machine learning and business intelligence platform engineered to predict customer churn, explain individual risk drivers, track feature drift (PSI), and optimize retention unit-economics across **3,000 unified customer accounts** (**2,500 Indian metropolitan profiles** across Mumbai, Bengaluru, Pune, Delhi, Hyderabad, Ahmedabad + **500 global hub accounts** across San Francisco, New York, London, Berlin, Singapore, Tokyo).

Unlike static demo dashboards, every metric, ROC curve, confusion matrix, cohort table, and prediction in the UI is directly produced by a reproducible Python ETL & Scikit-Learn pipeline and exposed through a validated FastAPI microservice.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    A["Raw Customer Data (2,500 India + 500 Global)"] --> B["etl_pipeline.py (Schema Checks, RFM Quantiles, Cohorts)"]
    B --> C["ml_pipeline.py (5-Fold Stratified CV & Holdout Eval)"]
    C --> D["churn_model.joblib + model_evaluation.json"]
    C --> E["analytics_bundle.json (Frontend Sync)"]
    D --> F["FastAPI Microservice (app.py + Pydantic v2)"]
    F --> G["React 18 Analytics UI + Chart.js + Power BI (.pbix)"]
    E --> G
```

---

## 🧪 Real ML Model Benchmarking (80/20 Holdout + 5-Fold Stratified CV)

All three models share an identical `ColumnTransformer` (`StandardScaler` + `OneHotEncoder`) evaluated on **600 stratified holdout test vectors** (`random_state=42`):

| Model | Holdout ROC-AUC | 5-Fold CV ROC-AUC | F1 Score | Accuracy | Role |
|---|---|---|---|---|---|
| **Logistic Regression (L2)** | **0.773** | **0.770 ± 0.021** | **0.518** | 74.8% | **Production Champion** |
| Random Forest Ensemble (200 trees) | 0.766 | 0.774 ± 0.019 | 0.490 | 75.3% | Shadow Challenger |
| HistGradientBoosting | 0.763 | 0.771 ± 0.018 | 0.483 | 74.7% | Gradient Boosted Candidate |

*Key Modeling Insight:* Because churn behavior exhibits smooth monotonic additive relationships across recency gap, support ticket friction, and order frequency, L2-regularized Logistic Regression achieves the top holdout ROC-AUC (`0.773`) and F1 (`0.518`) while enabling exact additive **local log-odds feature attribution**.

---

## ✨ Core Technical Capabilities

1. **Automated ETL & Data Quality Engine (`backend/etl_pipeline.py`)**:
   - Preserves all 2,500 original Indian accounts (`#10001–#12500`) and unifies 500 global enterprise accounts (`#12501–#13000`).
   - Enforces zero-duplicate, zero-null, and positive-spend schema constraints (`outputs/data_quality_report.csv`).
   - Computes quantile RFM segmentation and 6-month cohort retention matrices (`outputs/cohort_retention.csv`).
2. **ML Governance & Drift Monitoring (`ModelGovernance.jsx`)**:
   - Interactive **ROC-AUC curve comparison**, **2x2 Confusion Matrix** (`TP/FP/FN/TN`), **PR-AUC / LogLoss / Brier Score**, **Holdout Permutation Feature Importance**, and **Population Stability Index (PSI)** drift monitoring comparing Q1 vs Q2 cohorts.
3. **Explainable Churn Studio & Live Feature Inference (`AIStudio.jsx`)**:
   - Inspect any of the **3,000 accounts** or switch to the **Live What-If Scorer** to modify behavioral signals (`recency`, `orders`, `AOV`, `tickets`, `device`, `channel`) and score via `/api/v1/predict` (or exact Python exported weights offline) with local log-odds driver attribution.
4. **Unit-Economics Profit & Elasticity Simulator (`WhatIfSimulator.jsx`)**:
   - Models diminishing marginal uplift (`1 - exp(-d/16)`), gross margin compression from discounts, and support triage cost to plot the **Discount vs Net Incremental Profit Optimization Curve**.
5. **SQL & Data Copilot (`ChatAssistant.jsx`)**:
   - Natural-language analytical engine supporting hub comparisons (`Compare Bengaluru vs London`), compound filters (`Mumbai high risk`), channel ROI breakdown, and transparent equivalent **SQL query** previews.
6. **Power BI Integration (`PowerBiShowcase.jsx`)**:
   - Includes downloadable star-schema `AI_Ecommerce_Customer_Analytics.pbix` model synced with dataset KPIs.

---

## 📁 Repository Structure

```text
AI_Ecommerce_Customer_Analytics_Project/
├── .github/workflows/ci.yml                  # Automated Python tests + Frontend lint & build
├── Dockerfile & docker-compose.yml           # Full-stack containerized deployment
├── ai_ecommerce_customer_analytics/
│   ├── backend/
│   │   ├── etl_pipeline.py                   # Unified ETL, RFM quantiles, data quality, cohorts
│   │   ├── ml_pipeline.py                    # 5-fold CV training, permutation importance, PSI drift
│   │   ├── ai_model.py                       # Joblib inference, attribution, elasticity sim, NLP SQL
│   │   ├── schemas.py                        # Pydantic v2 request validation contracts
│   │   ├── app.py                            # FastAPI REST API (/health, /api/v1/*)
│   │   └── tests/test_api_and_ml.py          # Automated ML quality gate & API tests
│   ├── frontend/
│   │   ├── src/data/analytics_bundle.json    # Python-generated verified artifact bundle
│   │   ├── src/services/analyticsService.js  # Live FastAPI client + Python weight inference mirror
│   │   └── src/components/                   # Modular React 18 UI components
│   ├── outputs/                              # Cleaned CSV datasets, quality & cohort reports
│   ├── AI_Ecommerce_Customer_Analytics.pbix  # Power BI report file
│   └── requirements.txt
└── README.md
```

---

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)
```bash
docker-compose up --build
```
- FastAPI Swagger Docs: `http://localhost:8000/docs`
- React Dashboard: `http://localhost:5173`

### Option 2: Local Development
```bash
# 1. Train ML Pipeline & Start FastAPI
cd ai_ecommerce_customer_analytics
pip install -r requirements.txt
python backend/ml_pipeline.py
python -m unittest discover -s backend/tests -v
uvicorn backend.app:app --reload --port 8000

# 2. Start Frontend (new terminal)
cd ai_ecommerce_customer_analytics/frontend
npm install
npm run dev
```

---

*Built by Aksh Kumbhani — End-to-End Data Science & Full-Stack Analytics Engineering*
