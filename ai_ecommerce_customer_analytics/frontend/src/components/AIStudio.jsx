import React, { useState } from "react";
import { Sparkles, AlertTriangle, ShieldCheck, ArrowRight, Zap, Mail, Sliders, Cpu } from "lucide-react";
import { runLivePrediction } from "../services/analyticsService";

export default function AIStudio({ customers, selectedCustomer, onSelectCustomer, formatCurrency }) {
  const [mode, setMode] = useState("inspect"); // 'inspect' | 'sandbox'
  const [searchId, setSearchId] = useState("");
  const [generatedCampaign, setGeneratedCampaign] = useState(null);

  // Live Custom ML Scoring Sandbox State
  const [sandboxInput, setSandboxInput] = useState({
    age: 36,
    orders: 3,
    avg_order_value: 1850,
    support_tickets: 2,
    last_purchase_days: 120,
    nps_score: 6,
    app_sessions_30d: 10,
    cart_abandonment_rate: 48,
    device: "Mobile",
    acquisition_channel: "Google Ads",
    region: "India",
  });
  const [sandboxResult, setSandboxResult] = useState(null);
  const [isScoring, setIsScoring] = useState(false);

  const presets = customers.slice(0, 5);

  const handleScoreSandbox = async (nextInput = sandboxInput) => {
    setIsScoring(true);
    const res = await runLivePrediction(nextInput);
    setSandboxResult(res);
    setIsScoring(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchId.trim().toLowerCase();
    const found = customers.find(
      (c) =>
        String(c.id) === q ||
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q)
    );
    if (found) {
      onSelectCustomer(found);
      setGeneratedCampaign(null);
    } else {
      alert(`No account matching "${searchId}" found across ${customers.length} records.`);
    }
  };

  const handleGenerateCampaign = (cust) => {
    const isHigh = cust.churn_probability >= 50;
    setGeneratedCampaign({
      subject: isHigh
        ? `Priority Retention Credit for ${cust.name.split(" ")[0]} (20% Off Next Order)`
        : `VIP Loyalty Milestone Unlocked, ${cust.name.split(" ")[0]}`,
      body: `Hi ${cust.name},\n\nThank you for ${cust.orders} orders with us via ${cust.acquisition_channel}. Since it has been ${cust.last_purchase_days} days since your last order in ${cust.city}, we applied a personalized retention privilege to your account.\n\nPrescribed Strategy: ${cust.ai_recommended_action}\n\nBest regards,\nCustomerPulse Retention Team`,
    });
  };

  const activeProb = mode === "sandbox" && sandboxResult ? sandboxResult.churn_probability_pct : selectedCustomer?.churn_probability || 0;
  const activeRisk = mode === "sandbox" && sandboxResult ? sandboxResult.risk_level : selectedCustomer?.risk_level || "Low Risk";
  const activeFactors = mode === "sandbox" && sandboxResult ? sandboxResult.attributions : selectedCustomer?.top_factors || [];
  const activeAction = mode === "sandbox" && sandboxResult ? sandboxResult.recommended_action : selectedCustomer?.ai_recommended_action || "";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Mode Switcher Bar */}
      <div className="glass-panel" style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Cpu size={16} color="#2563eb" />
          <strong style={{ fontSize: 13.5, color: "#0f172a" }}>AI Churn Prediction Studio</strong>
          <span style={{ fontSize: 12, color: "#64748b" }}>• Key Risk Drivers + Live Custom Scorer</span>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", maxWidth: "100%" }}>
          <button
            onClick={() => setMode("inspect")}
            className="control-pill"
            style={{
              background: mode === "inspect" ? "#2563eb" : "#ffffff",
              color: mode === "inspect" ? "#ffffff" : "#334155",
              borderColor: mode === "inspect" ? "#2563eb" : "#cbd5e1",
              justifyContent: "center",
            }}
          >
            Inspect Account ({customers.length.toLocaleString()})
          </button>
          <button
            onClick={() => {
              setMode("sandbox");
              if (!sandboxResult) handleScoreSandbox(sandboxInput);
            }}
            className="control-pill"
            style={{
              background: mode === "sandbox" ? "#2563eb" : "#ffffff",
              color: mode === "sandbox" ? "#ffffff" : "#334155",
              borderColor: mode === "sandbox" ? "#2563eb" : "#cbd5e1",
              justifyContent: "center",
            }}
          >
            <Sliders size={12} /> Live What-If Scorer
          </button>
        </div>
      </div>

      <div className="ai-studio-container">
        {/* Left Panel: Either Customer Search/Presets OR Live Feature Sandbox */}
        <div className="ai-input-card">
          {mode === "inspect" ? (
            <>
              <div className="panel-title-group">
                <h3>
                  <Sparkles size={16} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />
                  Account Evaluation
                </h3>
                <p>Lookup any ID (#10001–#13000), name, or city</p>
              </div>

              <form onSubmit={handleSearch} style={{ marginTop: 14 }}>
                <div className="input-group-modern">
                  <input
                    type="text"
                    placeholder="e.g. 10015, Mumbai, Vance..."
                    className="modern-input"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                  />
                  <button type="submit" className="btn-predict">
                    Inspect <ArrowRight size={14} />
                  </button>
                </div>
              </form>

              <div className="preset-chip-list">
                {presets.map((c) => (
                  <div
                    key={c.id}
                    className={`preset-chip ${selectedCustomer?.id === c.id ? "active" : ""}`}
                    onClick={() => {
                      onSelectCustomer(c);
                      setGeneratedCampaign(null);
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: 13, color: "#0f172a", display: "block" }}>{c.name}</strong>
                      <span style={{ fontSize: 11.5, color: "#64748b" }}>
                        #{c.id} • {c.city} ({c.region})
                      </span>
                    </div>
                    <span
                      className={`risk-level-badge ${
                        c.churn_probability >= 70 ? "badge-high" : c.churn_probability >= 45 ? "badge-medium" : "badge-low"
                      }`}
                    >
                      {c.churn_probability}%
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="panel-title-group">
                <h3>
                  <Sliders size={16} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />
                  Live Feature Inference
                </h3>
                <p>Modify behavioral signals to score via Python ML model</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 14 }}>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600 }}>
                    <span>Recency Gap (Days)</span>
                    <strong style={{ color: "#2563eb" }}>{sandboxInput.last_purchase_days}d</strong>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="240"
                    value={sandboxInput.last_purchase_days}
                    onChange={(e) => {
                      const next = { ...sandboxInput, last_purchase_days: Number(e.target.value) };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600 }}>
                    <span>Support Tickets</span>
                    <strong style={{ color: "#e11d48" }}>{sandboxInput.support_tickets}</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={sandboxInput.support_tickets}
                    onChange={(e) => {
                      const next = { ...sandboxInput, support_tickets: Number(e.target.value) };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600 }}>
                    <span>Completed Orders</span>
                    <strong style={{ color: "#059669" }}>{sandboxInput.orders}</strong>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={sandboxInput.orders}
                    onChange={(e) => {
                      const next = { ...sandboxInput, orders: Number(e.target.value) };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600 }}>
                    <span>Avg Order Value</span>
                    <strong style={{ color: "#0f172a" }}>{formatCurrency(sandboxInput.avg_order_value)}</strong>
                  </div>
                  <input
                    type="range"
                    min="400"
                    max="5000"
                    step="100"
                    value={sandboxInput.avg_order_value}
                    onChange={(e) => {
                      const next = { ...sandboxInput, avg_order_value: Number(e.target.value) };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                    style={{ width: "100%" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <select
                    className="currency-select"
                    value={sandboxInput.device}
                    onChange={(e) => {
                      const next = { ...sandboxInput, device: e.target.value };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                  >
                    <option value="Mobile">Mobile</option>
                    <option value="Desktop">Desktop</option>
                    <option value="Tablet">Tablet</option>
                  </select>
                  <select
                    className="currency-select"
                    value={sandboxInput.acquisition_channel}
                    onChange={(e) => {
                      const next = { ...sandboxInput, acquisition_channel: e.target.value };
                      setSandboxInput(next);
                      handleScoreSandbox(next);
                    }}
                  >
                    <option value="Organic Search">Organic Search</option>
                    <option value="Google Ads">Google Ads</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Referral Partner">Referral Partner</option>
                    <option value="Email Marketing">Email Marketing</option>
                  </select>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Column: Risk Meter + Local Attribution */}
        {(selectedCustomer || sandboxResult) && (
          <div className="xai-result-panel">
            <div className="risk-meter-card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <span style={{ fontSize: 11.5, color: "#2563eb", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {mode === "sandbox"
                      ? "Live Custom Scenario Prediction"
                      : `Profile #${selectedCustomer.id} • ${selectedCustomer.segment}`}
                  </span>
                  <h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
                    {mode === "sandbox" ? "Custom Scenario Profile" : selectedCustomer.name}
                  </h2>
                  <p style={{ fontSize: 12.5, color: "#64748b" }}>
                    {mode === "sandbox"
                      ? `${sandboxInput.region} • ${sandboxInput.acquisition_channel} • ${sandboxInput.device}`
                      : `${selectedCustomer.city}, ${selectedCustomer.country} • ${selectedCustomer.acquisition_channel} • ${selectedCustomer.device}`}
                  </p>
                </div>

                <span
                  className={`risk-level-badge ${
                    activeProb >= 70 ? "badge-high" : activeProb >= 45 ? "badge-medium" : "badge-low"
                  }`}
                  style={{ fontSize: 13, padding: "6px 14px" }}
                >
                  {isScoring ? "Scoring..." : `${activeRisk} (${activeProb}%)`}
                </span>
              </div>

              <div className="meter-bar-container">
                <div
                  className="meter-bar-fill"
                  style={{
                    width: `${activeProb}%`,
                    background:
                      activeProb >= 70
                        ? "linear-gradient(90deg, #f59e0b, #e11d48)"
                        : activeProb >= 45
                        ? "linear-gradient(90deg, #0284c7, #f59e0b)"
                        : "linear-gradient(90deg, #059669, #0284c7)",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 130px), 1fr))", gap: 10, marginTop: 16 }}>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "10px 12px", borderRadius: 10 }}>
                  <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>Lifetime Spend</span>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a" }}>
                    {formatCurrency(
                      mode === "sandbox"
                        ? sandboxInput.orders * sandboxInput.avg_order_value
                        : selectedCustomer.total_spend
                    )}
                  </div>
                </div>
                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "10px 12px", borderRadius: 10 }}>
                  <span style={{ fontSize: 11, color: "#166534", fontWeight: 600 }}>12M Forecast LTV</span>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#059669" }}>
                    {formatCurrency(
                      mode === "sandbox" && sandboxResult
                        ? sandboxResult.predicted_ltv_12m
                        : selectedCustomer?.predicted_ltv_12m
                    )}
                  </div>
                </div>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "10px 12px", borderRadius: 10 }}>
                  <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>Recency Gap</span>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a" }}>
                    {mode === "sandbox" ? sandboxInput.last_purchase_days : selectedCustomer.last_purchase_days} Days
                  </div>
                </div>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "10px 12px", borderRadius: 10 }}>
                  <span style={{ fontSize: 11, color: "#64748b", fontWeight: 600 }}>Support Tickets</span>
                  <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a" }}>
                    {mode === "sandbox" ? sandboxInput.support_tickets : selectedCustomer.support_tickets}
                  </div>
                </div>
              </div>
            </div>

            {/* Local Feature Attributions + Action */}
            <div className="xai-breakdown-grid">
              <div className="xai-card">
                <h4>
                  <Zap size={15} color="#f59e0b" /> Top Risk & Retention Drivers
                </h4>
                <div className="factor-list">
                  {activeFactors.map((f, i) => (
                    <div key={i} className="factor-item">
                      <span className="factor-name">{f.factor}</span>
                      <span className={`factor-impact ${f.positive ? "impact-pos" : "impact-neg"}`}>
                        {f.impact || `${f.impact_pts > 0 ? "+" : ""}${f.impact_pts} pts`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="xai-card">
                <h4>
                  {activeProb >= 50 ? (
                    <AlertTriangle size={15} color="#e11d48" />
                  ) : (
                    <ShieldCheck size={15} color="#059669" />
                  )}{" "}
                  Prescribed Retention Strategy
                </h4>
                <p style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.6, marginBottom: 14 }}>
                  {activeAction}
                </p>

                {mode === "inspect" && (
                  <button onClick={() => handleGenerateCampaign(selectedCustomer)} className="btn-predict" style={{ width: "100%", justifyContent: "center" }}>
                    <Mail size={14} /> Draft Retention Outreach
                  </button>
                )}
              </div>
            </div>

            {generatedCampaign && mode === "inspect" && (
              <div className="glass-panel" style={{ background: "#eff6ff", borderColor: "#bfdbfe" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <strong style={{ fontSize: 13.5, color: "#1d4ed8" }}>Personalized Retention Email Draft</strong>
                  <span className="tab-badge">Ready to Dispatch</span>
                </div>
                <div style={{ fontSize: 12.5, color: "#0f172a", marginBottom: 6 }}>
                  <strong>Subject:</strong> {generatedCampaign.subject}
                </div>
                <div style={{ fontSize: 12, color: "#334155", whiteSpace: "pre-line", background: "#ffffff", padding: 12, borderRadius: 8, border: "1px solid #cbd5e1" }}>
                  {generatedCampaign.body}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
