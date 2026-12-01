import React, { useState, useEffect, useMemo, useRef } from "react";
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
  ChevronDown,
  Check,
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

function HeaderDropdown({ icon, value, options, onChange, align = "left", ariaLabel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={ref} className="custom-dropdown-wrap">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`custom-dropdown-btn ${open ? "open" : ""}`}
        aria-label={ariaLabel}
        aria-expanded={open}
      >
        <span className="custom-dropdown-left">
          {icon}
          <span className="custom-dropdown-label">{current.short}</span>
        </span>
        <ChevronDown size={13} className={`custom-dropdown-chevron ${open ? "rotated" : ""}`} />
      </button>

      {open && (
        <div className={`custom-dropdown-menu align-${align}`}>
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`custom-dropdown-item ${active ? "active" : ""}`}
              >
                <span>{opt.label}</span>
                {active && <Check size={13} color="#2563eb" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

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

  const marketOptions = [
    { value: "All", short: `All (${BUNDLE_METADATA.dataset_rows.toLocaleString()})`, label: `All Markets (${BUNDLE_METADATA.dataset_rows.toLocaleString()})` },
    { value: "India", short: `India (${BUNDLE_METADATA.india_rows.toLocaleString()})`, label: `India Hubs (${BUNDLE_METADATA.india_rows.toLocaleString()})` },
    { value: "Global", short: `Global (${BUNDLE_METADATA.global_rows.toLocaleString()})`, label: `Global Hubs (${BUNDLE_METADATA.global_rows.toLocaleString()})` },
  ];

  const currencyOptions = Object.keys(CURRENCIES).map((k) => ({
    value: k,
    short: CURRENCIES[k].short,
    label: CURRENCIES[k].label,
  }));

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
            <HeaderDropdown
              icon={<Users size={13} color="#2563eb" />}
              value={selectedRegion}
              options={marketOptions}
              onChange={setSelectedRegion}
              align="left"
              ariaLabel="Market Scope"
            />

            <HeaderDropdown
              icon={<Globe size={13} color="#2563eb" />}
              value={selectedCurrency}
              options={currencyOptions}
              onChange={setSelectedCurrency}
              align="right"
              ariaLabel="Currency"
            />

            <button
              onClick={handleDownloadExecutiveReport}
              className="control-pill header-action-pill"
              style={{ color: "#1d4ed8", borderColor: "#93c5fd", background: "#eff6ff", justifyContent: "center" }}
            >
              <Download size={13} /> Report
            </button>

            <div className="hero-status-pill header-action-pill" style={{ justifyContent: "center" }}>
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
                <Sparkles size={12} /> AI Retention Intelligence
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
