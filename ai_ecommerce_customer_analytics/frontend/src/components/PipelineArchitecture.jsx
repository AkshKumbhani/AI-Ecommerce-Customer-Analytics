import React from "react";
import { Workflow, ShieldCheck, CheckCircle2, Server } from "lucide-react";
import { DATA_PIPELINE_STAGES, DATA_QUALITY_CHECKS } from "../mockData";

export default function PipelineArchitecture({ apiStatus }) {
  const apiEndpoints = [
    { method: "GET", path: "/health", desc: "Service health, champion model key, indexed customer count & test ROC-AUC" },
    { method: "GET", path: "/api/v1/customers", desc: "Paginated customer records filtered by region, segment, channel & search" },
    { method: "GET", path: "/api/v1/models/governance", desc: "Multi-model 5-fold CV metrics, ROC curves, confusion matrices & PSI drift" },
    { method: "POST", path: "/api/v1/predict", desc: "Pydantic-validated real-time ML scoring + local log-odds feature attribution" },
    { method: "POST", path: "/api/v1/simulate", desc: "Unit-economics retention elasticity simulation with margin erosion modeling" },
    { method: "POST", path: "/api/v1/copilot/query", desc: "Natural-language aggregation endpoint returning metrics and SQL query" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="glass-panel" style={{ padding: "22px", borderRadius: 16 }}>
        <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 14, marginBottom: 18 }}>
          <div>
            <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
              <Workflow size={13} style={{ marginRight: 4 }} /> Verified Python ETL & ML Architecture
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
              End-to-End Engineering Pipeline & Automated Data Quality
            </h3>
            <p style={{ fontSize: 12.5, color: "#64748b" }}>
              Every stage below corresponds directly to executable Python scripts, unit tests, and Docker/CI workflows in this repository.
            </p>
          </div>
          <span className="hero-status-pill" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0" }}>
            <ShieldCheck size={13} color="#059669" /> GitHub Actions CI + Docker Ready
          </span>
        </div>

        {/* Visual Pipeline Stages */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {DATA_PIPELINE_STAGES.map((s, idx) => (
            <div
              key={idx}
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: 12,
                padding: "14px 18px",
                display: "grid",
                gridTemplateColumns: "250px 230px 1fr",
                alignItems: "center",
                gap: 14,
              }}
              className="pipeline-stage-card"
            >
              <span style={{ fontSize: 12, fontWeight: 800, color: "#2563eb" }}>{s.stage}</span>
              <div>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "#0f172a", background: "#ffffff", padding: "4px 12px", borderRadius: 20, border: "1px solid #cbd5e1", display: "inline-block" }}>
                  {s.tech}
                </span>
              </div>
              <p style={{ fontSize: 12.5, color: "#475569", margin: 0, lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Data Quality Audit + FastAPI Contract */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }} className="model-detail-grid">
        <div className="glass-panel" style={{ padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <CheckCircle2 size={17} color="#059669" />
            <h4 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Automated ETL Data Quality Audit</h4>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #cbd5e1", color: "#64748b", textAlign: "left" }}>
                <th style={{ padding: "6px 4px" }}>Validation Rule</th>
                <th style={{ padding: "6px 4px" }}>Observed</th>
                <th style={{ padding: "6px 4px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {DATA_QUALITY_CHECKS.map((q) => (
                <tr key={q.metric} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "8px 4px", fontWeight: 600, color: "#0f172a" }}>{q.check}</td>
                  <td style={{ padding: "8px 4px", fontWeight: 700, color: "#2563eb" }}>{q.value}</td>
                  <td style={{ padding: "8px 4px" }}>
                    <span style={{ fontSize: 10.5, fontWeight: 700, padding: "2px 8px", borderRadius: 10, background: q.status === "PASS" ? "#dcfce7" : "#e0f2fe", color: q.status === "PASS" ? "#15803d" : "#0369a1" }}>
                      {q.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="glass-panel" style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Server size={17} color="#2563eb" />
              <h4 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>FastAPI Microservice Contract</h4>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: apiStatus?.connected ? "#059669" : "#64748b" }}>
              {apiStatus?.connected ? "Live Connected" : "Offline Artifact Mode"}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {apiEndpoints.map((ep) => (
              <div key={ep.path} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: "2px 6px", borderRadius: 4, background: ep.method === "POST" ? "#dbeafe" : "#dcfce7", color: ep.method === "POST" ? "#1d4ed8" : "#15803d" }}>
                    {ep.method}
                  </span>
                  <code style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{ep.path}</code>
                </div>
                <span style={{ fontSize: 11.5, color: "#64748b" }}>{ep.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
