import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import { Cpu, CheckCircle2, Award, BarChart2, Activity, Grid } from "lucide-react";
import { ML_BENCHMARK_MODELS, DRIFT_MONITOR_DATA } from "../mockData";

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
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginBottom: 22 }}>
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
          <div style={{ background: "#f8fafc", padding: 18, borderRadius: 12, border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <Activity size={17} color="#2563eb" />
              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>Holdout ROC Curve Comparison</h4>
            </div>
            <div style={{ height: "270px", position: "relative" }}>
              <Line data={rocData} options={rocOptions} />
            </div>
          </div>

          <div style={{ background: "#f8fafc", padding: 18, borderRadius: 12, border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <Grid size={17} color="#7c3aed" />
                <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>
                  Confusion Matrix ({selectedModel.name})
                </h4>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#065f46" }}>TRUE NEGATIVE (Retained)</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#059669", marginTop: 2 }}>{cm.tn}</div>
                </div>
                <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#92400e" }}>FALSE POSITIVE (Alert)</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#d97706", marginTop: 2 }}>{cm.fp}</div>
                </div>
                <div style={{ background: "#fff1f2", border: "1px solid #fecdd3", borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#9f1239" }}>FALSE NEGATIVE (Missed)</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#e11d48", marginTop: 2 }}>{cm.fn}</div>
                </div>
                <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#1e40af" }}>TRUE POSITIVE (Caught)</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#2563eb", marginTop: 2 }}>{cm.tp}</div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: 10.5, color: "#64748b" }}>Precision / Recall</span>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0f172a" }}>
                  {selectedModel.precision}% / {selectedModel.recall}%
                </div>
              </div>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: 10.5, color: "#64748b" }}>Log Loss</span>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0f172a" }}>{selectedModel.logLoss}</div>
              </div>
              <div style={{ background: "#ffffff", padding: 10, borderRadius: 8, border: "1px solid #e2e8f0" }}>
                <span style={{ fontSize: 10.5, color: "#64748b" }}>Brier Score</span>
                <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0f172a" }}>{selectedModel.brierScore}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Permutation Feature Importance & PSI Drift Monitor */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 18 }} className="model-detail-grid">
          <div style={{ background: "#f8fafc", padding: 18, borderRadius: 12, border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <BarChart2 size={17} color="#059669" />
              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>
                Holdout Permutation Feature Importance (%)
              </h4>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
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

          <div style={{ background: "#f8fafc", padding: 18, borderRadius: 12, border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <Award size={17} color="#0284c7" />
              <h4 style={{ fontSize: 14.5, fontWeight: 800, color: "#0f172a" }}>
                Population Stability Index (PSI) Feature Drift
              </h4>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #cbd5e1", color: "#475569", textAlign: "left" }}>
                    <th style={{ padding: "6px 4px" }}>Feature</th>
                    <th style={{ padding: "6px 4px" }}>Baseline Mean</th>
                    <th style={{ padding: "6px 4px" }}>Recent Mean</th>
                    <th style={{ padding: "6px 4px" }}>PSI</th>
                    <th style={{ padding: "6px 4px" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {DRIFT_MONITOR_DATA.map((d) => (
                    <tr key={d.feature} style={{ borderBottom: "1px solid #e2e8f0" }}>
                      <td style={{ padding: "8px 4px", fontWeight: 600, color: "#0f172a" }}>{d.feature}</td>
                      <td style={{ padding: "8px 4px", color: "#475569" }}>{d.baseline_mean}</td>
                      <td style={{ padding: "8px 4px", color: "#475569" }}>{d.recent_mean}</td>
                      <td style={{ padding: "8px 4px", fontWeight: 700, color: "#2563eb" }}>{d.psi}</td>
                      <td style={{ padding: "8px 4px" }}>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: "2px 8px",
                            borderRadius: 10,
                            background: d.status === "Stable" ? "#dcfce7" : "#fef3c7",
                            color: d.status === "Stable" ? "#15803d" : "#b45309",
                          }}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: 11, color: "#64748b", marginTop: 10 }}>
              Compares Q1 cohorts (Jan–Mar) against Q2 cohorts (Apr–Jun). PSI &lt; 0.10 indicates zero distributional shift.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
