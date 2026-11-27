import React from "react";
import { BarChart3, Download, ExternalLink, ShieldCheck } from "lucide-react";

export default function PowerBiShowcase({ formatCurrency }) {
  return (
    <div className="glass-panel">
      <div className="panel-header-v2">
        <div>
          <span className="hero-badge-tag">
            <BarChart3 size={13} style={{ marginRight: 4 }} /> Enterprise Business Intelligence
          </span>
          <h3>Power BI Executive Analytics Dashboard</h3>
          <p style={{ fontSize: 13, color: "#94a3b8" }}>
            Interactive corporate intelligence suite constructed with Power BI Desktop & DAX calculations.
          </p>
        </div>
        <div>
          <a
            href="/AI_Ecommerce_Customer_Analytics.pbix"
            download="AI_Ecommerce_Customer_Analytics.pbix"
            className="btn-predict"
            style={{ textDecoration: "none" }}
          >
            <Download size={14} /> Download .PBIX Model
          </a>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, margin: "20px 0" }}>
        <div className="kpi-card-v2 emerald" style={{ padding: 16 }}>
          <span className="kpi-label">Total Revenue</span>
          <div className="kpi-value" style={{ color: "#34d399", fontSize: 24, margin: "4px 0" }}>$14.33M</div>
          <div className="kpi-subtext">Power BI DAX Calculated</div>
        </div>
        <div className="kpi-card-v2 cyan" style={{ padding: 16 }}>
          <span className="kpi-label">Customer Count</span>
          <div className="kpi-value" style={{ color: "#38bdf8", fontSize: 24, margin: "4px 0" }}>1,582</div>
          <div className="kpi-subtext">Processed Records</div>
        </div>
        <div className="kpi-card-v2 amber" style={{ padding: 16 }}>
          <span className="kpi-label">Avg Order Value</span>
          <div className="kpi-value" style={{ color: "#f59e0b", fontSize: 24, margin: "4px 0" }}>$1.82K</div>
          <div className="kpi-subtext">AOV per Order</div>
        </div>
        <div className="kpi-card-v2 rose" style={{ padding: 16 }}>
          <span className="kpi-label">Churn Rate</span>
          <div className="kpi-value" style={{ color: "#fb7185", fontSize: 24, margin: "4px 0" }}>23.39%</div>
          <div className="kpi-subtext">370 At-Risk Accounts</div>
        </div>
      </div>

      {/* Dashboard Mockup Frame */}
      <div
        style={{
          background: "var(--bg-primary)",
          border: "1px solid var(--border-color)",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div
          style={{
            background: "rgba(15, 23, 42, 0.9)",
            padding: "10px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid var(--border-color)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }}></span>
            <span style={{ marginLeft: 8, fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
              AI_Ecommerce_Customer_Analytics.pbix — Power BI Executive Report
            </span>
          </div>
          <span className="tab-badge" style={{ background: "rgba(245, 158, 11, 0.15)", color: "#f59e0b" }}>
            Power BI Pro Certified
          </span>
        </div>

        <div style={{ padding: 12, background: "#0b0f19", display: "flex", justifyContent: "center" }}>
          <img
            src="/powerbi_dashboard.jpg"
            alt="Power BI Customer Analytics Dashboard"
            style={{ width: "100%", height: "auto", borderRadius: 8, display: "block" }}
          />
        </div>
      </div>
    </div>
  );
}
