# AI E-Commerce Customer Analytics Platform

> **Live Resume Portfolio Project** — Built with React, FastAPI & Scikit-Learn

[![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)](https://reactjs.org/)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![ML](https://img.shields.io/badge/ML-Scikit--Learn-F7931E?logo=scikit-learn)](https://scikit-learn.org/)
[![PowerBI](https://img.shields.io/badge/BI-Power%20BI-F2C811?logo=powerbi)](https://powerbi.microsoft.com/)

---

## 🚀 Live Demo

| Service | Link |
|---|---|
| **Frontend (Vercel)** | *Deploy to Vercel and paste your link here* |
| **Backend API (Render/Railway)** | *Deploy backend and paste your API link here* |
| **Power BI Report** | *Publish Power BI to web and paste link here* |

---

## 📌 Project Overview

An end-to-end AI-powered customer analytics platform for e-commerce businesses. It integrates:

- **RFM Customer Segmentation** (Recency, Frequency, Monetary)
- **Churn Prediction ML Model** (Logistic Regression via Scikit-Learn)
- **Real-Time REST API** (FastAPI backend)
- **Interactive React Dashboard** (Chart.js visualizations)
- **Power BI BI Report** (.pbix file included)

---

## 🏗️ Project Structure

```
AI_Ecommerce_Customer_Analytics_Project/
│
├── ai_ecommerce_customer_analytics/
│   ├── backend/            # FastAPI REST API
│   │   ├── app.py          # API routes & CORS
│   │   └── ai_model.py     # Scikit-Learn churn model
│   ├── frontend/           # React + Vite + Chart.js UI
│   │   ├── src/
│   │   │   ├── App.jsx     # Main dashboard component
│   │   │   ├── App.css     # Full responsive styles
│   │   │   └── index.css   # Global design tokens
│   │   └── public/
│   ├── outputs/
│   │   └── customer_data.csv  # Dataset
│   ├── AI_Ecommerce_Customer_Analytics.pbix  # Power BI Dashboard
│   └── requirements.txt
└── README.md
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Chart.js, Lucide Icons |
| Backend | Python 3.11+, FastAPI, Uvicorn |
| ML / AI | Scikit-Learn, Pandas, NumPy |
| BI | Microsoft Power BI Desktop |
| Deployment | Vercel (Frontend) + Render (Backend) |

---

## 🔧 Local Setup

### 1. Backend (FastAPI)
```bash
cd ai_ecommerce_customer_analytics
pip install -r requirements.txt
cd backend
uvicorn app:app --reload --port 8000
```
API runs at → `http://127.0.0.1:8000`

### 2. Frontend (React)
```bash
cd ai_ecommerce_customer_analytics/frontend
npm install
npm run dev
```
Frontend runs at → `http://localhost:5173`

---

## 🌐 Deploying to Vercel + Render

### Frontend → Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
3. Set **Root Directory** to `ai_ecommerce_customer_analytics/frontend`
4. Add environment variable: `VITE_API_URL=<your-backend-url>`
5. Deploy!

### Backend → Render.com
1. Go to [render.com](https://render.com) → New Web Service → Import GitHub repo
2. Set **Root Directory** to `ai_ecommerce_customer_analytics`
3. Set **Build Command**: `pip install -r requirements.txt`
4. Set **Start Command**: `uvicorn backend.app:app --host 0.0.0.0 --port $PORT`
5. Deploy! Copy the URL and paste it as `VITE_API_URL` in Vercel.

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check |
| `GET` | `/customers` | All customer records |
| `GET` | `/summary` | KPI metrics |
| `GET` | `/segments` | RFM segmentation |
| `GET` | `/predict/{id}` | AI churn prediction |

---

## 📈 Power BI Dashboard

A `.pbix` Power BI file is included at `ai_ecommerce_customer_analytics/AI_Ecommerce_Customer_Analytics.pbix`.

To embed it live in the web app:
1. Open in Power BI Desktop → Publish to Power BI Service
2. File → Embed Report → **Publish to web (public)**
3. Copy the iframe URL and update the frontend

---

*Resume Portfolio Project — Built by Aksh*
