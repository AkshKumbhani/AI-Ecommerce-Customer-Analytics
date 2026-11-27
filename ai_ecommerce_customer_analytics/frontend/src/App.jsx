import React, { useState } from "react";
import "./App.css";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import {
  Sparkles,
  BarChart3,
  Bot,
  Users,
  Sliders,
  DollarSign,
  Activity,
  Globe,
  Calendar,
  Cpu,
  Workflow,
  Download,
} from "lucide-react";

import { ENTERPRISE_CUSTOMERS, CURRENCIES } from "./mockData";
import KpiCards from "./components/KpiCards";
import OverviewDashboard from "./components/OverviewDashboard";
import AIStudio from "./components/AIStudio";
import WhatIfSimulator from "./components/WhatIfSimulator";
import CustomerExplorer from "./components/CustomerExplorer";
import ChatAssistant from "./components/ChatAssistant";
import PowerBiShowcase from "./components/PowerBiShowcase";
import ModelGovernance from "./components/ModelGovernance";
import PipelineArchitecture from "./components/PipelineArchitecture";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function App() {
  const [activeTab, setActiveTab] = useState("overview"); // overview | ai-studio | simulator | governance | pipeline | explorer | copilot | powerbi
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [selectedCustomer, setSelectedCustomer] = useState(ENTERPRISE_CUSTOMERS[0]);

  const currency = CURRENCIES[selectedCurrency] || CURRENCIES.USD;

  const formatCurrency = (val) => {
    const converted = Math.round(val * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const handleSelectForAi = (customer) => {
    setSelectedCustomer(customer);
    setActiveTab("ai-studio");
  };

  const handleDownloadExecutiveReport = () => {
    const reportText = `CUSTOMERINTELLIGENCE AI - EXECUTIVE BRIEFING
Generated: ${new Date().toUTCString()}
Status: Production Deployed (92.4% XGBoost Model)

1. MACRO SUMMARY:
- Total Evaluated Accounts: ${ENTERPRISE_CUSTOMERS.length}
- Annual Gross Revenue: ${formatCurrency(ENTERPRISE_CUSTOMERS.reduce((a, c) => a + c.total_spend, 0))}
- Cumulative 12M LTV Forecast: ${formatCurrency(ENTERPRISE_CUSTOMERS.reduce((a, c) => a + c.predicted_ltv_12m, 0))}
- Active Churn Rate: ${((ENTERPRISE_CUSTOMERS.filter(c => c.churn_probability >= 50).length / ENTERPRISE_CUSTOMERS.length) * 100).toFixed(1)}%

2. MODEL GOVERNANCE:
- Production Model: XGBoost Trees (ROC-AUC: 0.941, Latency: 14ms)
- Primary Feature Weights: Recency Gap (34.2%), Support Friction (22.8%)

3. EXECUTIVE INTERVENTIONS:
- Automated Win-Back Sequences Active
- SLA Acceleration Yields 4.8x Campaign ROI
`;
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Executive_Customer_Analytics_Report_${new Date().toISOString().split("T")[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app-container">
      {/* Modern Navigation Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-section">
            <div className="brand-logo-badge">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="brand-title">CustomerPulse AI</h1>
              <div className="brand-tagline">Enterprise E-Commerce Intelligence & Churn AI (MNC Grade)</div>
            </div>
          </div>

          <div className="header-controls">
            {/* Global Currency Switcher */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Globe size={14} color="#64748b" />
              <select
                className="currency-select"
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
              >
                {Object.keys(CURRENCIES).map((curr) => (
                  <option key={curr} value={curr}>
                    {CURRENCIES[curr].label}
                  </option>
                ))}
              </select>
            </div>

            {/* Download Executive Briefing */}
            <button
              onClick={handleDownloadExecutiveReport}
              className="control-pill"
              style={{ color: "#1d4ed8", borderColor: "#93c5fd", background: "#eff6ff" }}
            >
              <Download size={13} /> Executive Report
            </button>

            {/* Live Status Indicator */}
            <div className="hero-status-pill">
              <span className="status-dot-pulse" />
              <span>Global Production Live (140 Accounts)</span>
            </div>
          </div>
        </div>
      </header>

      {/* Modular Navigation Bar with ML Governance & Architecture */}
      <div className="nav-tabs-wrapper">
        <nav className="nav-tabs">
          <button
            className={`nav-tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <Activity size={15} /> Executive Overview
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "ai-studio" ? "active" : ""}`}
            onClick={() => setActiveTab("ai-studio")}
          >
            <Sparkles size={15} /> AI Churn Studio (XAI)
            <span className="tab-badge">SHAP</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "governance" ? "active" : ""}`}
            onClick={() => setActiveTab("governance")}
          >
            <Cpu size={15} /> Model Governance
            <span className="tab-badge" style={{ background: "#dcfce7", color: "#15803d" }}>92.4% XGB</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "pipeline" ? "active" : ""}`}
            onClick={() => setActiveTab("pipeline")}
          >
            <Workflow size={15} /> Big Data Architecture
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "simulator" ? "active" : ""}`}
            onClick={() => setActiveTab("simulator")}
          >
            <Sliders size={15} /> "What-If" Revenue Simulator
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "explorer" ? "active" : ""}`}
            onClick={() => setActiveTab("explorer")}
          >
            <Users size={15} /> Global Accounts ({ENTERPRISE_CUSTOMERS.length})
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "copilot" ? "active" : ""}`}
            onClick={() => setActiveTab("copilot")}
          >
            <Bot size={15} /> Data Copilot
            <span className="tab-badge" style={{ background: "#e0f2fe", color: "#0369a1" }}>NLP</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "powerbi" ? "active" : ""}`}
            onClick={() => setActiveTab("powerbi")}
          >
            <BarChart3 size={15} /> Power BI Executive Report
          </button>
        </nav>
      </div>

      {/* Main Content Workspace */}
      <main className="main-wrapper">
        {/* Executive Hero Banner */}
        <section className="hero-banner">
          <div className="hero-header">
            <div>
              <span className="hero-badge-tag">
                <Sparkles size={12} /> Tier-1 Enterprise Data Science & Retention Platform
              </span>
              <h2 className="hero-title">Predictive Retention & Customer Lifetime Intelligence</h2>
              <p className="hero-desc">
                Enterprise analytics suite combining XGBoost churn scoring (92.4% Accuracy, 0.941 ROC-AUC),
                SHAP feature importance factor weights, BG/NBD lifetime value forecasting, and Power BI corporate reporting.
              </p>
            </div>
          </div>
        </section>

        {/* Global KPI Cards (always visible on top) */}
        <KpiCards
          customers={ENTERPRISE_CUSTOMERS}
          currency={currency}
          formatCurrency={formatCurrency}
        />

        {/* Active Tab Component View */}
        <div style={{ marginTop: 24 }}>
          {activeTab === "overview" && (
            <OverviewDashboard
              customers={ENTERPRISE_CUSTOMERS}
              currency={currency}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === "ai-studio" && (
            <AIStudio
              customers={ENTERPRISE_CUSTOMERS}
              selectedCustomer={selectedCustomer}
              onSelectCustomer={setSelectedCustomer}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === "governance" && <ModelGovernance />}

          {activeTab === "pipeline" && <PipelineArchitecture />}

          {activeTab === "simulator" && (
            <WhatIfSimulator
              customers={ENTERPRISE_CUSTOMERS}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === "explorer" && (
            <CustomerExplorer
              customers={ENTERPRISE_CUSTOMERS}
              formatCurrency={formatCurrency}
              onSelectForAi={handleSelectForAi}
            />
          )}

          {activeTab === "copilot" && (
            <ChatAssistant
              customers={ENTERPRISE_CUSTOMERS}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === "powerbi" && (
            <PowerBiShowcase formatCurrency={formatCurrency} />
          )}
        </div>
      </main>

      {/* Corporate Modern Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div>
            <strong>CustomerPulse AI Platform (Enterprise MNC Edition)</strong> — Built for Global E-Commerce Retention & Machine Learning Governance
          </div>
          <div>React 18 • Vite • XGBoost • FastAPI • Power BI Pro Certified</div>
        </div>
      </footer>
    </div>
  );
}
