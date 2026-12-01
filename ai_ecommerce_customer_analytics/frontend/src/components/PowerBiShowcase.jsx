import React from "react";
import { BarChart3, Download } from "lucide-react";

export default function PowerBiShowcase({ customers = [], formatCurrency }) {
  const totalRevenue = customers.reduce((sum, c) => sum + c.total_spend, 0);
  const totalOrders = customers.reduce((sum, c) => sum + c.orders, 0);
  const aov = Math.round(totalRevenue / Math.max(1, totalOrders));
  const atRisk = customers.filter((c) => c.churn_probability >= 50).length;
  const churnRate = ((atRisk / Math.max(1, customers.length)) * 100).toFixed(2);

  return (
    <div className="glass-panel" style={{ background: "#ffffff", padding: "24px", borderRadius: 16 }}>
      <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 16, marginBottom: 20 }}>
        <div>
          <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
            <BarChart3 size={13} style={{ marginRight: 4 }} /> Business Intelligence & DAX Layer
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
            Power BI Executive Analytics Dashboard
          </h3>
          <p style={{ fontSize: 13, color: "#64748b" }}>
            Live metrics below reconcile dynamically with the {customers.length.toLocaleString()} active customer records alongside the downloadable `.pbix` report model.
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

      {/* Live Reconciled KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: 14, marginBottom: 24 }}>
        <div className="kpi-card-v2 emerald" style={{ padding: 16 }}>
          <span className="kpi-label">Active Dataset Revenue</span>
          <div className="kpi-value" style={{ color: "#059669", fontSize: 22, margin: "4px 0" }}>
            {formatCurrency ? formatCurrency(totalRevenue) : totalRevenue.toLocaleString()}
          </div>
          <div className="kpi-subtext">Synchronized with ETL</div>
        </div>
        <div className="kpi-card-v2 cyan" style={{ padding: 16 }}>
          <span className="kpi-label">Customer Count</span>
          <div className="kpi-value" style={{ color: "#0284c7", fontSize: 22, margin: "4px 0" }}>
            {customers.length.toLocaleString()}
          </div>
          <div className="kpi-subtext">Processed Profiles</div>
        </div>
        <div className="kpi-card-v2 amber" style={{ padding: 16 }}>
          <span className="kpi-label">Blended AOV</span>
          <div className="kpi-value" style={{ color: "#d97706", fontSize: 22, margin: "4px 0" }}>
            {formatCurrency ? formatCurrency(aov) : aov.toLocaleString()}
          </div>
          <div className="kpi-subtext">Revenue / Completed Orders</div>
        </div>
        <div className="kpi-card-v2 rose" style={{ padding: 16 }}>
          <span className="kpi-label">High-Risk Rate</span>
          <div className="kpi-value" style={{ color: "#e11d48", fontSize: 22, margin: "4px 0" }}>
            {churnRate}%
          </div>
          <div className="kpi-subtext">{atRisk.toLocaleString()} At-Risk Accounts</div>
        </div>
      </div>

      {/* Clean Pure White Showcase Frame */}
      <div style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)" }}>
        <div style={{ background: "#f8fafc", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, flex: "1 1 200px" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444", flexShrink: 0 }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f59e0b", flexShrink: 0 }}></span>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981", flexShrink: 0 }}></span>
            <span style={{ marginLeft: 4, fontSize: 12, color: "#475569", fontWeight: 700, overflowWrap: "anywhere", wordBreak: "break-word" }}>
              Power BI Executive Report (.pbix)
            </span>
          </div>
          <span className="tab-badge" style={{ background: "#fef3c7", color: "#b45309" }}>
            DAX Star-Schema Model
          </span>
        </div>

        <div style={{ padding: "8px", background: "#ffffff", display: "flex", justifyContent: "center" }}>
          <img
            src="/powerbi_dashboard.jpg"
            alt="Power BI Customer Analytics Dashboard"
            style={{ width: "100%", height: "auto", borderRadius: 8, display: "block", border: "1px solid #f1f5f9" }}
          />
        </div>
      </div>
    </div>
  );
}
