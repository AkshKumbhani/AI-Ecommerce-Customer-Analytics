import React, { useState } from "react";
import { Sparkles, AlertTriangle, ShieldCheck, ArrowRight, Zap, Target, Mail } from "lucide-react";

export default function AIStudio({ customers, selectedCustomer, onSelectCustomer, formatCurrency }) {
  const [searchId, setSearchId] = useState("");
  const [generatedCampaign, setGeneratedCampaign] = useState(null);

  const presets = customers.slice(0, 5);

  const handleSearch = (e) => {
    e.preventDefault();
    const found = customers.find((c) => String(c.id) === searchId.trim());
    if (found) {
      onSelectCustomer(found);
      setGeneratedCampaign(null);
    } else {
      alert(`Customer ID ${searchId} not found in database.`);
    }
  };

  const handleGenerateCampaign = () => {
    if (!selectedCustomer) return;
    const isHigh = selectedCustomer.churn_probability >= 50;
    setGeneratedCampaign({
      subject: isHigh
        ? `🚨 We miss you, ${selectedCustomer.name.split(" ")[0]}! Here's an exclusive 20% courtesy VIP credit`
        : `✨ An exclusive perk for our top member, ${selectedCustomer.name.split(" ")[0]}`,
      body: `Hi ${selectedCustomer.name},\n\nWe noticed it's been ${selectedCustomer.last_purchase_days} days since your last order on ${selectedCustomer.acquisition_channel}. To celebrate your loyalty (${selectedCustomer.orders} completed purchases), we've credited a personalized voucher to your account.\n\nRecommended Action: ${selectedCustomer.ai_recommended_action}\n\nValid for next 48 hours only.\nWarm regards,\nExecutive VIP Team`,
    });
  };

  return (
    <div className="ai-studio-container">
      {/* Left Column: Preset Evaluation & Search */}
      <div className="ai-input-card">
        <div className="panel-title-group">
          <h3><Sparkles size={16} color="#818cf8" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> Recruiter Evaluation Studio</h3>
          <p>Instant 1-Click Evaluation profiles with SHAP feature factors</p>
        </div>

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
                <strong style={{ fontSize: 13, color: "#f8fafc", display: "block" }}>{c.name}</strong>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>ID: {c.id} • {c.city}</span>
              </div>
              <span
                className={`risk-level-badge ${
                  c.churn_probability >= 70 ? "badge-high" : c.churn_probability >= 40 ? "badge-medium" : "badge-low"
                }`}
              >
                {c.risk_level}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSearch} style={{ marginTop: 20 }}>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>
            Lookup By Customer ID:
          </label>
          <div className="input-group-modern">
            <input
              type="text"
              placeholder="e.g. 10008, 10045"
              className="modern-input"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
            <button type="submit" className="btn-predict">
              Predict <ArrowRight size={14} />
            </button>
          </div>
        </form>
      </div>

      {/* Right Column: Explainable AI Breakdown & GenAI Marketing Action */}
      {selectedCustomer && (
        <div className="xai-result-panel">
          {/* Risk Level Banner */}
          <div className="risk-meter-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
              <div>
                <span style={{ fontSize: 12, color: "#38bdf8", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Active Prediction Profile: #{selectedCustomer.id}
                </span>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{selectedCustomer.name}</h2>
                <p style={{ fontSize: 13, color: "#94a3b8" }}>
                  {selectedCustomer.city} • Channel: {selectedCustomer.acquisition_channel} • Device: {selectedCustomer.device}
                </p>
              </div>

              <span
                className={`risk-level-badge ${
                  selectedCustomer.churn_probability >= 70 ? "badge-high" : selectedCustomer.churn_probability >= 40 ? "badge-medium" : "badge-low"
                }`}
                style={{ fontSize: 13, padding: "6px 16px" }}
              >
                {selectedCustomer.risk_level} ({selectedCustomer.churn_probability}% Probability)
              </span>
            </div>

            {/* Meter Bar */}
            <div className="meter-bar-container">
              <div
                className="meter-bar-fill"
                style={{
                  width: `${selectedCustomer.churn_probability}%`,
                  background:
                    selectedCustomer.churn_probability >= 70
                      ? "linear-gradient(90deg, #f59e0b, #f43f5e)"
                      : selectedCustomer.churn_probability >= 40
                      ? "linear-gradient(90deg, #06b6d4, #f59e0b)"
                      : "linear-gradient(90deg, #10b981, #06b6d4)",
                }}
              ></div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748b" }}>
              <span>0% Stable</span>
              <span>50% Threshold</span>
              <span>100% Imminent Churn</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginTop: 18 }}>
              <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>Historical Spend</span>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#f8fafc" }}>{formatCurrency(selectedCustomer.total_spend)}</div>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>12M Forecast LTV</span>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#10b981" }}>{formatCurrency(selectedCustomer.predicted_ltv_12m)}</div>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>Recency Gap</span>
                <div style={{ fontSize: 16, fontWeight: 800, color: selectedCustomer.last_purchase_days > 60 ? "#fb7185" : "#f8fafc" }}>
                  {selectedCustomer.last_purchase_days} Days
                </div>
              </div>
              <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "10px 14px", borderRadius: 8 }}>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>Support Friction</span>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#f8fafc" }}>{selectedCustomer.support_tickets} Tickets</div>
              </div>
            </div>
          </div>

          {/* Explainable AI Factor Weights (SHAP style) */}
          <div className="glass-panel">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>
              <Target size={15} color="#ec4899" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> Explainable AI (XAI) Attribution Factors
            </h3>
            {selectedCustomer.top_factors.map((f, i) => (
              <div key={i} className="factor-pill">
                <span>{f.factor}</span>
                <span className={`factor-impact ${f.positive ? "benefit" : "risk"}`}>{f.impact} Churn Risk</span>
              </div>
            ))}
          </div>

          {/* GenAI Marketing Retention Strategy */}
          <div className="glass-panel" style={{ border: "1px solid rgba(99, 102, 241, 0.3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>
                  <Zap size={15} color="#6366f1" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> GenAI Retention Intervention Engine
                </h3>
                <p style={{ fontSize: 12, color: "#94a3b8" }}>Automated AI strategy generation calibrated to user risk score</p>
              </div>
              <button onClick={handleGenerateCampaign} className="btn-predict" style={{ fontSize: 12, padding: "8px 14px" }}>
                <Mail size={13} /> Generate Campaign Copy
              </button>
            </div>

            <div style={{ background: "rgba(99, 102, 241, 0.08)", border: "1px solid rgba(99, 102, 241, 0.2)", borderRadius: 8, padding: 14 }}>
              <strong style={{ fontSize: 12, color: "#a5b4fc", display: "block", marginBottom: 4 }}>AI Prescribed Tactic:</strong>
              <p style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.5 }}>{selectedCustomer.ai_recommended_action}</p>
            </div>

            {generatedCampaign && (
              <div style={{ marginTop: 14, background: "rgba(0, 0, 0, 0.4)", borderRadius: 8, padding: 14, border: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <div style={{ fontSize: 12, color: "#38bdf8", fontWeight: 700, marginBottom: 4 }}>Email Subject:</div>
                <div style={{ fontSize: 13, color: "#f8fafc", fontWeight: 600, marginBottom: 10 }}>{generatedCampaign.subject}</div>
                <div style={{ fontSize: 12, color: "#38bdf8", fontWeight: 700, marginBottom: 4 }}>Personalized Body:</div>
                <pre style={{ fontSize: 12, color: "#cbd5e1", whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{generatedCampaign.body}</pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
