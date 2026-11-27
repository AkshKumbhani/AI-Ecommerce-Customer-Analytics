import React, { useState } from "react";
import { Sliders, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { calculateWhatIfImpact } from "../mockData";

export default function WhatIfSimulator({ customers, formatCurrency }) {
  const [discountPct, setDiscountPct] = useState(15);
  const [supportReductionHrs, setSupportReductionHrs] = useState(12);
  const [isScheduled, setIsScheduled] = useState(false);

  const simulation = calculateWhatIfImpact(customers, discountPct, supportReductionHrs);

  const handleDeploy = () => {
    setIsScheduled(true);
    setTimeout(() => setIsScheduled(false), 3000);
  };

  return (
    <div className="glass-panel" style={{ border: "1px solid #bfdbfe", padding: "18px", width: "100%", maxWidth: "100%", boxSizing: "border-box" }}>
      <div className="panel-header-v2">
        <div className="panel-title-group">
          <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>
            <Sliders size={17} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> 
            Executive "What-If" Revenue Optimization Simulator
          </h3>
          <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
            Simulate dynamic retention discounts and AI support SLA acceleration across all 140 accounts
          </p>
        </div>
        <span className="hero-status-pill"><Award size={13} /> Monte Carlo Calibrated</span>
      </div>

      <div className="simulator-grid" style={{ width: "100%", minWidth: 0 }}>
        {/* Sliders Area */}
        <div className="simulator-slider-box" style={{ width: "100%", minWidth: 0, boxSizing: "border-box" }}>
          <div className="slider-group">
            <div className="slider-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Target Retention Discount</span>
              <strong style={{ color: "#2563eb", fontSize: 14 }}>{discountPct}% Off</strong>
            </div>
            <input
              type="range"
              min="5"
              max="35"
              step="5"
              value={discountPct}
              onChange={(e) => setDiscountPct(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <span style={{ fontSize: 11, color: "#64748b", display: "block", marginTop: 4 }}>
              Applied dynamically to dormant high-churn carts & win-back emails
            </span>
          </div>

          <div className="slider-group" style={{ marginTop: 20 }}>
            <div className="slider-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Support SLA Speedup</span>
              <strong style={{ color: "#0284c7", fontSize: 14 }}>-{supportReductionHrs} Hours Resolution</strong>
            </div>
            <input
              type="range"
              min="2"
              max="24"
              step="2"
              value={supportReductionHrs}
              onChange={(e) => setSupportReductionHrs(Number(e.target.value))}
              style={{ width: "100%", cursor: "pointer" }}
            />
            <span style={{ fontSize: 11, color: "#64748b", display: "block", marginTop: 4 }}>
              AI auto-triage resolution acceleration for friction tickets
            </span>
          </div>
        </div>

        {/* Real-Time Impact Metric Cards */}
        <div className="simulator-results-box" style={{ width: "100%", minWidth: 0 }}>
          <div className="kpi-card-v2 emerald" style={{ padding: "14px 16px", minWidth: 0 }}>
            <span className="kpi-label">Accounts Saved</span>
            <div className="kpi-value" style={{ color: "#059669", fontSize: "clamp(18px, 4vw, 22px)", margin: "4px 0", wordBreak: "break-word" }}>
              +{simulation.savedCustomers} Customers
            </div>
            <div className="kpi-subtext">Prevented from active churn</div>
          </div>

          <div className="kpi-card-v2 cyan" style={{ padding: "14px 16px", minWidth: 0 }}>
            <span className="kpi-label">Retained 12M LTV</span>
            <div className="kpi-value" style={{ color: "#0284c7", fontSize: "clamp(18px, 4vw, 22px)", margin: "4px 0", wordBreak: "break-word" }}>
              {formatCurrency(simulation.revenueSaved)}
            </div>
            <div className="kpi-subtext">Cumulative protected revenue</div>
          </div>

          <div className="kpi-card-v2 amber simulator-roi-card" style={{ padding: "16px", minWidth: 0 }}>
            <div className="simulator-roi-inner" style={{ width: "100%" }}>
              <div style={{ minWidth: 0 }}>
                <span className="kpi-label">Projected Campaign ROI Multiple</span>
                <div className="kpi-value" style={{ color: "#d97706", fontSize: "clamp(20px, 4vw, 26px)", margin: "4px 0", wordBreak: "break-word" }}>
                  {simulation.roiMultiple}x Return
                </div>
                <div className="kpi-subtext">Calculated net of discount coupon expenses</div>
              </div>
              <button
                className="btn-predict"
                style={{
                  width: "100%",
                  maxWidth: "100%",
                  marginTop: 10,
                  padding: "10px 14px",
                  fontSize: 12,
                  justifyContent: "center",
                  background: isScheduled ? "#059669" : undefined,
                }}
                onClick={handleDeploy}
              >
                {isScheduled ? (
                  <>
                    <CheckCircle2 size={14} /> Scheduled for {simulation.savedCustomers} Accounts!
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> Deploy Strategy Sequence
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
