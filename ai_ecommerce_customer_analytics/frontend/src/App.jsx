import React, { useState, useMemo } from "react";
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
} from "lucide-react";

import { ENTERPRISE_CUSTOMERS, CURRENCIES } from "./mockData";
import KpiCards from "./components/KpiCards";
import OverviewDashboard from "./components/OverviewDashboard";
import AIStudio from "./components/AIStudio";
import WhatIfSimulator from "./components/WhatIfSimulator";
import CustomerExplorer from "./components/CustomerExplorer";
import ChatAssistant from "./components/ChatAssistant";
import PowerBiShowcase from "./components/PowerBiShowcase";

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
  const [activeTab, setActiveTab] = useState("overview"); // overview | ai-studio | simulator | explorer | copilot | powerbi
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [dateFilter, setDateFilter] = useState("All");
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

  return (
    <div className="app-container">
      {/* Background Ambient Aura */}
      <div className="ambient-glow" />

      {/* Modern Navigation Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-section">
            <div className="brand-logo-badge">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="brand-title">CustomerPulse AI</h1>
              <div className="brand-tagline">Enterprise Customer Intelligence & Churn AI</div>
            </div>
          </div>

          <div className="header-controls">
            {/* Global Currency Switcher */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Globe size={14} color="#94a3b8" />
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

            {/* Live Status Indicator */}
            <div className="hero-status-pill">
              <span className="status-dot-pulse" />
              <span>Production Live (120 Profiles)</span>
            </div>
          </div>
        </div>
      </header>

      {/* Modular Navigation Bar */}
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
            className={`nav-tab-btn ${activeTab === "simulator" ? "active" : ""}`}
            onClick={() => setActiveTab("simulator")}
          >
            <Sliders size={15} /> "What-If" Revenue Simulator
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "explorer" ? "active" : ""}`}
            onClick={() => setActiveTab("explorer")}
          >
            <Users size={15} /> Customer Database ({ENTERPRISE_CUSTOMERS.length})
          </button>

          <button
            className={`nav-tab-btn ${activeTab === "copilot" ? "active" : ""}`}
            onClick={() => setActiveTab("copilot")}
          >
            <Bot size={15} /> AI Analytics Copilot
            <span className="tab-badge" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#34d399" }}>NLP</span>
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
                <Sparkles size={12} /> Tier-1 Data Science & Customer Analytics Platform
              </span>
              <h2 className="hero-title">Predictive Retention & Customer Lifetime Intelligence</h2>
              <p className="hero-desc">
                High-performance analytics workspace incorporating Logistic Regression churn scoring,
                SHAP feature importance factor weights, dynamic RFM behavioral clustering, and automated GenAI retention sequences.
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
            <strong>CustomerPulse AI Platform</strong> — Built for Enterprise E-Commerce Retention & Business Intelligence
          </div>
          <div>React 18 • Chart.js • Python FastAPI Model • Power BI Certified</div>
        </div>
      </footer>
    </div>
  );
}
