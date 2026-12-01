import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import { Cpu, CheckCircle2, BarChart2, Activity, Grid } from "lucide-react";
import { ML_BENCHMARK_MODELS } from "../mockData";

export default function ModelGovernance() {
  const championIdx = Math.max(
    0,
    ML_BENCHMARK_MODELS.findIndex((m) => m.status === "Production Champion")
  );
  const [selectedModel, setSelectedModel] = useState(ML_BENCHMARK_MODELS[championIdx]);

  const colors = ["#2563eb", "#059669", "#d97706"];

  const rocData = {
    datasets: [
      ...ML_BENCHMARK_MODELS.map((m, idx) => ({
        label: `${m.name} (AUC ${m.rocAuc})`,
        data: m.rocCurve.map((pt) => ({ x: pt.fpr, y: pt.tpr })),
        borderColor: colors[idx % colors.length],
        backgroundColor: "transparent",
        borderWidth: selectedModel.key === m.key ? 3 : 1.8,
        pointRadius: selectedModel.key === m.key ? 2.5 : 0,
        tension: 0.25,
      })),
      {
        label: "Random Baseline (AUC 0.500)",
        data: [
          { x: 0, y: 0 },
          { x: 1, y: 1 },
        ],
        borderColor: "#94a3b8",
        borderDash: [5, 5],
        borderWidth: 1.5,
        pointRadius: 0,
      },
    ],
  };

  const rocOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        type: "linear",
        min: 0,
        max: 1,
        title: { display: true, text: "False Positive Rate (1 - Specificity)", color: "#475569", font: { size: 11, weight: 700 } },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
      y: {
        type: "linear",
        min: 0,
        max: 1,
        title: { display: true, text: "True Positive Rate (Recall)", color: "#475569", font: { size: 11, weight: 700 } },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
    },
    plugins: {
      legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } },
    },
  };

  const cm = selectedModel.confusionMatrix || { tn: 0, fp: 0, fn: 0, tp: 0 };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div className="glass-panel" style={{ padding: "22px", borderRadius: 16 }}>
        <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 14, marginBottom: 18 }}>
          <div>
            <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe" }}>
              <Cpu size={13} style={{ marginRight: 4 }} /> Verified Scikit-Learn Model Governance
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
              Multi-Model Holdout Benchmarking & Statistical Validation
            </h3>
            <p style={{ fontSize: 12.5, color: "#64748b" }}>
              Evaluated with 5-Fold Stratified Cross-Validation and an 80/20 holdout split ({selectedModel.testSamples} test vectors). Click any model card to inspect its ROC curve, confusion matrix, and permutation weights.
            </p>
          </div>
          <span className="hero-status-pill" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0" }}>
            <CheckCircle2 size={13} color="#059669" /> All Models Validated in CI
          </span>
        </div>

        {/* Model Selector Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 14, marginBottom: 22 }}>
          {ML_BENCHMARK_MODELS.map((m) => {
            const isSelected = selectedModel.key === m.key;
            const isChamp = m.status === "Production Champion";
            return (
              <div
                key={m.key}
                onClick={() => setSelectedModel(m)}
                className="kpi-card-v2"
                style={{
                  cursor: "pointer",
                  background: isSelected ? "#eff6ff" : "#ffffff",
                  borderColor: isSelected ? "#2563eb" : "#e2e8f0",
                  boxShadow: isSelected ? "0 4px 14px rgba(37, 99, 235, 0.14)" : "var(--shadow-sm)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8, gap: 6 }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 12,
                      background: isChamp ? "#dcfce7" : "#f1f5f9",
                      color: isChamp ? "#15803d" : "#475569",
                    }}
                  >
                    {m.status}
                  </span>
                  <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>
                    CV: {m.cvRocMean} ± {m.cvRocStd}
                  </span>
                </div>

                <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a", marginBottom: 2 }}>{m.name}</h4>
                <p style={{ fontSize: 11.5, color: "#64748b", marginBottom: 12 }}>{m.type}</p>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, borderTop: "1px solid #e2e8f0", paddingTop: 10 }}>
                  <div>
                    <span style={{ fontSize: 10.5, color: "#64748b" }}>ROC-AUC</span>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#2563eb" }}>{m.rocAuc}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: 10.5, color: "#64748b" }}>PR-AUC</span>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#059669" }}>{m.prAuc}</div>
                  </div>
                  <div>
                    <span style={{ fontSize: 10.5, color: "#64748b" }}>F1 Score</span>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "#7c3aed" }}>{m.f1Score}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ROC Curve + Confusion Matrix */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 18 }} className="model-detail-grid">
          <div style={{ background: "#f8fafc", padding: 16, borderRadius: 12, border: "1px solid #e2e8f0", minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Activity size={17} color="#2563eb" />
              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>Holdout ROC Curve Comparison</h4>
            </div>
            <div style={{ height: "270px", position: "relative", minWidth: 0 }}>
              <Line data={rocData} options={rocOptions} />
            </div>
          </div>

          <div style={{ background: "#f8fafc", padding: 16, borderRadius: 12, border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14, minWidth: 0 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <Grid size={17} color="#7c3aed" style={{ flexShrink: 0 }} />
                <h4 style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", overflowWrap: "anywhere" }}>
                  Confusion Matrix ({selectedModel.name})
                </h4>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 115px), 1fr))", gap: 8 }}>
                <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 10, padding: "10px 8px", textAlign: "center", minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#065f46" }}>TRUE NEGATIVE</div>
                  <div style={{ fontSize: 10, color: "#047857" }}>(Retained)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#059669", marginTop: 2 }}>{cm.tn}</div>
                </div>
                <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, padding: "10px 8px", textAlign: "center", minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#92400e" }}>FALSE POSITIVE</div>
                  <div style={{ fontSize: 10, color: "#b45309" }}>(Alert)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#d97706", marginTop: 2 }}>{cm.fp}</div>
                </div>
                <div style={{ background: "#fff1f2", border: "1px solid #fecdd3", borderRadius: 10, padding: "10px 8px", textAlign: "center", minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#9f1239" }}>FALSE NEGATIVE</div>
                  <div style={{ fontSize: 10, color: "#be123c" }}>(Missed)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#e11d48", marginTop: 2 }}>{cm.fn}</div>
                </div>
                <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "10px 8px", textAlign: "center", minWidth: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#1e40af" }}>TRUE POSITIVE</div>
                  <div style={{ fontSize: 10, color: "#1d4ed8" }}>(Caught)</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#2563eb", marginTop: 2 }}>{cm.tp}</div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 95px), 1fr))", gap: 8 }}>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0", minWidth: 0 }}>
                <span style={{ fontSize: 10.5, color: "#64748b", display: "block" }}>Precision / Recall</span>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>
                  {selectedModel.precision}% / {selectedModel.recall}%
                </div>
              </div>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0", minWidth: 0 }}>
                <span style={{ fontSize: 10.5, color: "#64748b", display: "block" }}>Log Loss</span>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{selectedModel.logLoss}</div>
              </div>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0", minWidth: 0 }}>
                <span style={{ fontSize: 10.5, color: "#64748b", display: "block" }}>Brier Score</span>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{selectedModel.brierScore}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Feature Drivers */}
        <div style={{ marginTop: 18 }}>
          <div style={{ background: "#f8fafc", padding: 18, borderRadius: 12, border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <BarChart2 size={17} color="#059669" />
              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>
                Top Predictive Churn Drivers (%)
              </h4>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 12 }}>
              {selectedModel.featureWeights.map((fw, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, color: "#334155", marginBottom: 3 }}>
                    <span>{fw.feature}</span>
                    <span style={{ color: "#2563eb", fontWeight: 700 }}>{fw.weight}%</span>
                  </div>
                  <div style={{ width: "100%", height: 6, background: "#e2e8f0", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${Math.min(100, fw.weight * 1.8)}%`, height: "100%", background: "linear-gradient(90deg, #2563eb, #3b82f6)", borderRadius: 4 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
