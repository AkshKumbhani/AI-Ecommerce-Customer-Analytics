import React, { useState, useEffect, useMemo } from "react";
import "./App.css";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
  Title,
} from "chart.js";
import {
  Sparkles,
  BarChart3,
  Bot,
  Users,
  Sliders,
  Activity,
  Globe,
  Cpu,
  Download,
} from "lucide-react";

import { ENTERPRISE_CUSTOMERS, CURRENCIES, BUNDLE_METADATA, ML_BENCHMARK_MODELS } from "./mockData";
import { checkBackendHealth } from "./services/analyticsService";
import KpiCards from "./components/KpiCards";
import OverviewDashboard from "./components/OverviewDashboard";
import AIStudio from "./components/AIStudio";
import WhatIfSimulator from "./components/WhatIfSimulator";
import CustomerExplorer from "./components/CustomerExplorer";
import ChatAssistant from "./components/ChatAssistant";
import PowerBiShowcase from "./components/PowerBiShowcase";
import ModelGovernance from "./components/ModelGovernance";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Filler,
  Title
);

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedCurrency, setSelectedCurrency] = useState("INR");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(ENTERPRISE_CUSTOMERS[0]);
  const [apiStatus, setApiStatus] = useState({ connected: false });

  useEffect(() => {
    checkBackendHealth().then((res) => setApiStatus(res));
  }, []);

  const filteredCustomers = useMemo(() => {
    if (selectedRegion === "All") return ENTERPRISE_CUSTOMERS;
    if (selectedRegion === "India") return ENTERPRISE_CUSTOMERS.filter((c) => c.region === "India");
    return ENTERPRISE_CUSTOMERS.filter((c) => c.region !== "India");
  }, [selectedRegion]);

  const currency = CURRENCIES[selectedCurrency] || CURRENCIES.INR;

  const formatCurrency = (val) => {
    const converted = Math.round(Number(val || 0) * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const handleSelectForAi = (customer) => {
    setSelectedCustomer(customer);
    setActiveTab("ai-studio");
  };

  const championModel =
    ML_BENCHMARK_MODELS.find((m) => m.status === "Production Champion") || ML_BENCHMARK_MODELS[0];

  const handleDownloadExecutiveReport = () => {
    const totalRev = filteredCustomers.reduce((a, c) => a + c.total_spend, 0);
    const totalLtv = filteredCustomers.reduce((a, c) => a + c.predicted_ltv_12m, 0);
    const highRiskCount = filteredCustomers.filter((c) => c.churn_probability >= 50).length;

    const reportText = `CUSTOMERPULSE AI - EXECUTIVE ANALYTICS BRIEFING
Generated: ${new Date().toUTCString()}
Market Scope: ${selectedRegion} (${filteredCustomers.length.toLocaleString()} Customer Profiles)

1. PORTFOLIO METRICS (${currency.label}):
- Evaluated Customer Accounts: ${filteredCustomers.length.toLocaleString()}
- Historical Gross Revenue: ${formatCurrency(totalRev)}
- Projected 12M LTV Portfolio: ${formatCurrency(totalLtv)}
- High Churn Risk (>=50%): ${highRiskCount} (${((highRiskCount / Math.max(1, filteredCustomers.length)) * 100).toFixed(1)}%)

2. ML MODEL PERFORMANCE:
${ML_BENCHMARK_MODELS.map((m) => `- ${m.name}: ROC-AUC ${m.rocAuc} | F1 ${m.f1Score} | Accuracy ${m.accuracy}%`).join("\n")}
`;
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CustomerPulse_Executive_Brief_${new Date().toISOString().split("T")[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-section">
            <div className="brand-logo-badge">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="brand-title">CustomerPulse AI</h1>
              <div className="brand-tagline">
                E-Commerce Customer Intelligence & Churn Analytics
              </div>
            </div>
          </div>

          <div className="header-controls">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Users size={14} color="#64748b" />
              <select
                className="currency-select"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                aria-label="Market Scope"
              >
                <option value="All">All Markets ({BUNDLE_METADATA.dataset_rows.toLocaleString()})</option>
                <option value="India">India Hubs ({BUNDLE_METADATA.india_rows.toLocaleString()})</option>
                <option value="Global">Global Hubs ({BUNDLE_METADATA.global_rows.toLocaleString()})</option>
              </select>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Globe size={14} color="#64748b" />
              <select
                className="currency-select"
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
                aria-label="Currency"
              >
                {Object.keys(CURRENCIES).map((curr) => (
                  <option key={curr} value={curr}>
                    {CURRENCIES[curr].label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleDownloadExecutiveReport}
              className="control-pill"
              style={{ color: "#1d4ed8", borderColor: "#93c5fd", background: "#eff6ff" }}
            >
              <Download size={13} /> Report
            </button>

            <div className="hero-status-pill">
              <span className="status-dot-pulse" />
              <span>{apiStatus.connected ? "Live API" : `${filteredCustomers.length.toLocaleString()} Active`}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="nav-tabs-wrapper">
        <nav className="nav-tabs">
          <button
            className={`nav-tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <Activity size={15} /> Overview
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "ai-studio" ? "active" : ""}`}
            onClick={() => setActiveTab("ai-studio")}
          >
            <Sparkles size={15} /> Churn Studio
            <span className="tab-badge">AI</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "simulator" ? "active" : ""}`}
            onClick={() => setActiveTab("simulator")}
          >
            <Sliders size={15} /> ROI Simulator
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "governance" ? "active" : ""}`}
            onClick={() => setActiveTab("governance")}
          >
            <Cpu size={15} /> ML Insights
            <span className="tab-badge" style={{ background: "#dcfce7", color: "#15803d" }}>
              {championModel.rocAuc} AUC
            </span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "explorer" ? "active" : ""}`}
            onClick={() => setActiveTab("explorer")}
          >
            <Users size={15} /> Customers ({filteredCustomers.length.toLocaleString()})
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "copilot" ? "active" : ""}`}
            onClick={() => setActiveTab("copilot")}
          >
            <Bot size={15} /> AI Copilot
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "powerbi" ? "active" : ""}`}
            onClick={() => setActiveTab("powerbi")}
          >
            <BarChart3 size={15} /> Power BI
          </button>
        </nav>
      </div>

      <main className="main-wrapper">
        <section className="hero-banner">
          <div className="hero-header">
            <div style={{ flex: 1, minWidth: 0 }}>
              <span className="hero-badge-tag">
                <Sparkles size={12} /> Customer Retention & Revenue Intelligence
              </span>
              <h2 className="hero-title">Predictive Retention & Lifetime Value Analytics</h2>
              <p className="hero-desc">
                Interactive customer analytics across {filteredCustomers.length.toLocaleString()} unified India & Global accounts — featuring real-time churn scoring, cohort retention tracking, and retention ROI optimization.
              </p>
            </div>
            <div className="hero-meta-badges">
              <div className="hero-meta-chip">
                <span className="hero-meta-label">Production Model</span>
                <strong>{championModel.name}</strong>
              </div>
              <div className="hero-meta-chip">
                <span className="hero-meta-label">Validation Score</span>
                <strong>{championModel.rocAuc} ROC-AUC</strong>
              </div>
            </div>
          </div>
        </section>

        <KpiCards customers={filteredCustomers} formatCurrency={formatCurrency} />

        <div style={{ marginTop: 20 }}>
          {activeTab === "overview" && (
            <OverviewDashboard customers={filteredCustomers} currency={currency} />
          )}

          {activeTab === "ai-studio" && (
            <AIStudio
              customers={filteredCustomers}
              selectedCustomer={selectedCustomer}
              onSelectCustomer={setSelectedCustomer}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === "governance" && <ModelGovernance />}

          {activeTab === "simulator" && (
            <WhatIfSimulator customers={filteredCustomers} formatCurrency={formatCurrency} />
          )}

          {activeTab === "explorer" && (
            <CustomerExplorer
              customers={filteredCustomers}
              formatCurrency={formatCurrency}
              onSelectForAi={handleSelectForAi}
            />
          )}

          {activeTab === "copilot" && (
            <ChatAssistant customers={filteredCustomers} formatCurrency={formatCurrency} />
          )}

          {activeTab === "powerbi" && (
            <PowerBiShowcase customers={filteredCustomers} formatCurrency={formatCurrency} />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <div>
            <strong>CustomerPulse AI</strong> — Customer Analytics & Churn Intelligence ({BUNDLE_METADATA.dataset_rows.toLocaleString()} Profiles)
          </div>
          <div>
            React 18 • Chart.js • FastAPI • Scikit-Learn • Power BI
          </div>
        </div>
      </footer>
    </div>
  );
}
