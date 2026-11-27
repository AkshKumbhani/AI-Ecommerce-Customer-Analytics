import React, { useState } from "react";
import { Cpu, CheckCircle2, Award, Zap, TrendingUp, Layers, HelpCircle, BarChart2 } from "lucide-react";
import { ML_BENCHMARK_MODELS } from "../mockData";

export default function ModelGovernance() {
  const [selectedModel, setSelectedModel] = useState(ML_BENCHMARK_MODELS[0]);

  return (
    <div className="glass-panel" style={{ padding: "24px", borderRadius: 16 }}>
      {/* Header */}
      <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 16, marginBottom: 20 }}>
        <div>
          <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
            <Cpu size={13} style={{ marginRight: 4 }} /> ML Model Evaluation & Governance
          </span>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
            Production Model Benchmarking & Statistical Evaluation
          </h3>
          <p style={{ fontSize: 13, color: "#64748b" }}>
            Comparative evaluation between Production Champion (XGBoost) and Challenger architectures (Random Forest & Logistic Regression) on 100,000+ test vectors.
          </p>
        </div>
        <span className="hero-status-pill" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0" }}>
          <CheckCircle2 size={13} color="#059669" /> Drift Score: 0.012 (Nominal)
        </span>
      </div>

      {/* Model Cards Selector */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 14, marginBottom: 24 }}>
        {ML_BENCHMARK_MODELS.map((m, idx) => {
          const isSelected = selectedModel.name === m.name;
          return (
            <div
              key={idx}
              onClick={() => setSelectedModel(m)}
              className="kpi-card-v2"
              style={{
                cursor: "pointer",
                background: isSelected ? "#eff6ff" : "#ffffff",
                borderColor: isSelected ? "#2563eb" : "#e2e8f0",
                boxShadow: isSelected ? "0 4px 14px rgba(37, 99, 235, 0.15)" : "var(--shadow-sm)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: 12,
                    background: idx === 0 ? "#dcfce7" : "#f1f5f9",
                    color: idx === 0 ? "#15803d" : "#475569",
                  }}
                >
                  {m.status}
                </span>
                <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>{m.latencyMs}ms Latency</span>
              </div>

              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>{m.name}</h4>
              <p style={{ fontSize: 12, color: "#64748b", marginBottom: 12 }}>{m.type}</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, borderTop: "1px solid #e2e8f0", paddingTop: 10 }}>
                <div>
                  <span style={{ fontSize: 11, color: "#64748b" }}>Accuracy</span>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>{m.accuracy}%</div>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: "#64748b" }}>ROC-AUC</span>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#2563eb" }}>{m.rocAuc}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Model Deep Dive */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="model-detail-grid">
        {/* Metric Badges */}
        <div style={{ background: "#f8fafc", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <Award size={18} color="#2563eb" />
            <h4 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Confusion & Verification Metrics</h4>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "#ffffff", padding: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: 11.5, color: "#64748b" }}>Precision Score</span>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#059669", marginTop: 2 }}>{selectedModel.precision}%</div>
              <span style={{ fontSize: 10.5, color: "#94a3b8" }}>Low false alarm rate</span>
            </div>
            <div style={{ background: "#ffffff", padding: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: 11.5, color: "#64748b" }}>Recall Sensitivity</span>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#2563eb", marginTop: 2 }}>{selectedModel.recall}%</div>
              <span style={{ fontSize: 10.5, color: "#94a3b8" }}>Catches ~90% true churners</span>
            </div>
            <div style={{ background: "#ffffff", padding: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: 11.5, color: "#64748b" }}>F1 Harmonic Mean</span>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#7c3aed", marginTop: 2 }}>{selectedModel.f1Score}</div>
              <span style={{ fontSize: 10.5, color: "#94a3b8" }}>Balanced precision/recall</span>
            </div>
            <div style={{ background: "#ffffff", padding: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}>
              <span style={{ fontSize: 11.5, color: "#64748b" }}>Inference Latency</span>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", marginTop: 2 }}>{selectedModel.latencyMs} ms</div>
              <span style={{ fontSize: 10.5, color: "#94a3b8" }}>Sub-second SLA compliant</span>
            </div>
          </div>
        </div>

        {/* Global Feature Weights */}
        <div style={{ background: "#f8fafc", padding: 20, borderRadius: 12, border: "1px solid #e2e8f0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <BarChart2 size={18} color="#059669" />
            <h4 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Feature Importance Weights (%)</h4>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {selectedModel.featureWeights.map((fw, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, color: "#334155", marginBottom: 3 }}>
                  <span>{fw.feature}</span>
                  <span style={{ color: "#2563eb", fontWeight: 700 }}>{fw.weight}%</span>
                </div>
                <div style={{ width: "100%", height: 6, background: "#e2e8f0", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ width: `${fw.weight * 2.2}%`, height: "100%", background: "linear-gradient(90deg, #2563eb, #3b82f6)", borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
