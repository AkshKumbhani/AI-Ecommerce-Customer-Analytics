import React from "react";
import { Layers, Workflow, Server, Database, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import { DATA_PIPELINE_STAGES } from "../mockData";

export default function PipelineArchitecture() {
  return (
    <div className="glass-panel" style={{ padding: "24px", borderRadius: 16 }}>
      {/* Header */}
      <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 16, marginBottom: 20 }}>
        <div>
          <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
            <Workflow size={13} style={{ marginRight: 4 }} /> Enterprise Data Engineering
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
            End-to-End Big Data & Machine Learning Production Pipeline
          </h3>
          <p style={{ fontSize: 13, color: "#64748b" }}>
            Enterprise architecture blueprint showing continuous streaming ingestion, lakehouse dimensional modeling, ML feature store, and FastAPI real-time inference.
          </p>
        </div>
        <span className="hero-status-pill" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0" }}>
          <ShieldCheck size={13} color="#059669" /> CI/CD Automated (GitHub Actions)
        </span>
      </div>

      {/* Visual Pipeline Flow Stages */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {DATA_PIPELINE_STAGES.map((s, idx) => (
          <div
            key={idx}
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: 12,
              padding: "16px 20px",
              display: "grid",
              gridTemplateColumns: "240px 220px 1fr",
              alignItems: "center",
              gap: 16,
            }}
            className="pipeline-stage-card"
          >
            <div>
              <span style={{ fontSize: 12, fontWeight: 800, color: "#2563eb", display: "block" }}>{s.stage}</span>
            </div>

            <div>
              <span
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: "#0f172a",
                  background: "#ffffff",
                  padding: "5px 12px",
                  borderRadius: 20,
                  border: "1px solid #cbd5e1",
                  display: "inline-block",
                }}
              >
                {s.tech}
              </span>
            </div>

            <div>
              <p style={{ fontSize: 12.5, color: "#475569", margin: 0, lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Architecture Highlights Summary */}
      <div style={{ marginTop: 22, background: "#eff6ff", border: "1px solid #bfdbfe", padding: 18, borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14 }}>
        <div>
          <strong style={{ fontSize: 13, color: "#1e40af", display: "block" }}>🎯 MNC Hiring Evaluation Key Takeaway:</strong>
          <span style={{ fontSize: 12.5, color: "#334155" }}>
            Demonstrates mastery across the complete Data Lifecycle: Streaming Ingestion ➔ Star Schema Warehousing ➔ Feature Store ➔ XGBoost Model Deployment.
          </span>
        </div>
        <span className="control-pill" style={{ background: "#ffffff", borderColor: "#2563eb", color: "#1d4ed8", fontWeight: 700 }}>
          Production Grade SLA: 99.9% Uptime
        </span>
      </div>
    </div>
  );
}
