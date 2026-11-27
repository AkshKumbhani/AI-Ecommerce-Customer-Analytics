import React from "react";
import { BarChart3, Download } from "lucide-react";

export default function PowerBiShowcase({ formatCurrency }) {
  return (
    <div className="glass-panel" style={{ background: "#ffffff", padding: "24px", borderRadius: 16 }}>
      <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 16, marginBottom: 20 }}>
        <div>
          <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
            <BarChart3 size={13} style={{ marginRight: 4 }} /> Enterprise Business Intelligence
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
            Power BI Executive Analytics Dashboard
          </h3>
          <p style={{ fontSize: 13, color: "#64748b" }}>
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
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
        <div className="kpi-card-v2 emerald" style={{ padding: 16 }}>
          <span className="kpi-label">Total Revenue</span>
          <div className="kpi-value" style={{ color: "#059669", fontSize: 24, margin: "4px 0" }}>$14.33M</div>
          <div className="kpi-subtext">Power BI DAX Calculated</div>
        </div>
        <div className="kpi-card-v2 cyan" style={{ padding: 16 }}>
          <span className="kpi-label">Customer Count</span>
          <div className="kpi-value" style={{ color: "#0284c7", fontSize: 24, margin: "4px 0" }}>1,582</div>
          <div className="kpi-subtext">Processed Records</div>
        </div>
        <div className="kpi-card-v2 amber" style={{ padding: 16 }}>
          <span className="kpi-label">Avg Order Value</span>
          <div className="kpi-value" style={{ color: "#d97706", fontSize: 24, margin: "4px 0" }}>$1.82K</div>
          <div className="kpi-subtext">AOV per Order</div>
        </div>
        <div className="kpi-card-v2 rose" style={{ padding: 16 }}>
          <span className="kpi-label">Churn Rate</span>
          <div className="kpi-value" style={{ color: "#e11d48", fontSize: 24, margin: "4px 0" }}>23.39%</div>
          <div className="kpi-subtext">370 At-Risk Accounts</div>
        </div>
      </div>

      {/* Clean Pure White Showcase Frame (No dark/blue wrapper background) */}
      <div
        style={{
          background: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        }}
      >
        <div
          style={{
            background: "#f8fafc",
            padding: "12px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444" }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b" }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }}></span>
            <span style={{ marginLeft: 8, fontSize: 13, color: "#475569", fontWeight: 700 }}>
              AI_Ecommerce_Customer_Analytics.pbix — Power BI Executive Report
            </span>
          </div>
          <span className="tab-badge" style={{ background: "#fef3c7", color: "#b45309" }}>
            Power BI Pro Certified
          </span>
        </div>

        {/* Pure White Container - 100% Crisp & Clean */}
        <div style={{ padding: "8px", background: "#ffffff", display: "flex", justifyContent: "center" }}>
          <img
            src="/powerbi_dashboard.jpg"
            alt="Power BI Customer Analytics Dashboard"
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 8,
              display: "block",
              border: "1px solid #f1f5f9",
            }}
          />
        </div>
      </div>
    </div>
  );
}
