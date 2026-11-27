import React, { useState } from "react";
import { Sliders, Award } from "lucide-react";
import { calculateWhatIfImpact } from "../mockData";

export default function WhatIfSimulator({ customers, formatCurrency }) {
  const [discountPct, setDiscountPct] = useState(15);
  const [supportReductionHrs, setSupportReductionHrs] = useState(12);

  const simulation = calculateWhatIfImpact(customers, discountPct, supportReductionHrs);

  return (
    <div className="glass-panel" style={{ border: "1px solid #bfdbfe", padding: "20px" }}>
      <div className="panel-header-v2">
        <div className="panel-title-group">
          <h3>
            <Sliders size={16} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> 
            Executive "What-If" Revenue Optimization Simulator
          </h3>
          <p>Model the financial ROI of automated retention incentives and customer service response acceleration</p>
        </div>
        <span className="hero-status-pill"><Award size={13} /> Monte Carlo Calibrated</span>
      </div>

      <div className="simulator-grid">
        {/* Sliders Area */}
        <div className="simulator-slider-box">
          <div className="slider-group">
            <div className="slider-label">
              <span>Target Retention Discount</span>
              <strong style={{ color: "#2563eb" }}>{discountPct}% Off</strong>
            </div>
            <input
              type="range"
              min="5"
              max="35"
              step="5"
              value={discountPct}
              onChange={(e) => setDiscountPct(Number(e.target.value))}
            />
            <span style={{ fontSize: 11, color: "#64748b" }}>Applied dynamically to dormant high-churn carts</span>
          </div>

          <div className="slider-group" style={{ marginTop: 20 }}>
            <div className="slider-label">
              <span>Support SLA Speedup</span>
              <strong style={{ color: "#0284c7" }}>-{supportReductionHrs} Hours Resolution</strong>
            </div>
            <input
              type="range"
              min="2"
              max="24"
              step="2"
              value={supportReductionHrs}
              onChange={(e) => setSupportReductionHrs(Number(e.target.value))}
            />
            <span style={{ fontSize: 11, color: "#64748b" }}>AI auto-triage resolution acceleration</span>
          </div>
        </div>

        {/* Real-Time Impact Metric Cards */}
        <div className="simulator-results-box">
          <div className="kpi-card-v2 emerald" style={{ padding: "14px 16px" }}>
            <span className="kpi-label">Accounts Saved</span>
            <div className="kpi-value" style={{ color: "#059669", fontSize: 20 }}>
              +{simulation.savedCustomers} Customers
            </div>
            <div className="kpi-subtext">Prevented from active churn</div>
          </div>

          <div className="kpi-card-v2 cyan" style={{ padding: "14px 16px" }}>
            <span className="kpi-label">Retained 12M LTV</span>
            <div className="kpi-value" style={{ color: "#0284c7", fontSize: 20 }}>
              {formatCurrency(simulation.revenueSaved)}
            </div>
            <div className="kpi-subtext">Cumulative protected revenue</div>
          </div>

          <div className="kpi-card-v2 amber simulator-roi-card" style={{ padding: "16px" }}>
            <div className="simulator-roi-inner">
              <div>
                <span className="kpi-label">Projected Campaign ROI Multiple</span>
                <div className="kpi-value" style={{ color: "#d97706", fontSize: 24, margin: "3px 0" }}>
                  {simulation.roiMultiple}x Return
                </div>
                <div className="kpi-subtext">Calculated net of discount coupon expenses</div>
              </div>
              <button
                className="btn-predict"
                style={{ width: "100%", maxWidth: "260px" }}
                onClick={() => alert(`Automation Scheduled! Executing ${discountPct}% incentive sequence for ${simulation.savedCustomers} accounts.`)}
              >
                Deploy Strategy Sequence
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
