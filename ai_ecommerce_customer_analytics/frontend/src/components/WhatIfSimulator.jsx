import React, { useState } from "react";
import { Sliders, TrendingUp, DollarSign, Users, ShieldAlert, Award } from "lucide-react";
import { calculateWhatIfImpact } from "../mockData";

export default function WhatIfSimulator({ customers, formatCurrency }) {
  const [discountPct, setDiscountPct] = useState(15);
  const [supportReductionHrs, setSupportReductionHrs] = useState(12);

  const simulation = calculateWhatIfImpact(customers, discountPct, supportReductionHrs);

  return (
    <div className="glass-panel" style={{ border: "1px solid rgba(99, 102, 241, 0.3)" }}>
      <div className="panel-header-v2">
        <div className="panel-title-group">
          <h3>
            <Sliders size={16} color="#6366f1" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> Executive "What-If" Revenue Optimization Simulator
          </h3>
          <p>Model the financial ROI of automated retention incentives and customer service response acceleration</p>
        </div>
        <span className="hero-status-pill"><Award size={13} /> Monte Carlo Calibrated</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginTop: 16 }}>
        {/* Sliders Area */}
        <div style={{ background: "rgba(255, 255, 255, 0.02)", padding: 20, borderRadius: 12, border: "1px solid var(--border-color)" }}>
          <div className="slider-group">
            <div className="slider-label">
              <span>Target Retention Discount</span>
              <strong style={{ color: "#6366f1" }}>{discountPct}% Off</strong>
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

          <div className="slider-group" style={{ marginTop: 24 }}>
            <div className="slider-label">
              <span>Support SLA Speedup</span>
              <strong style={{ color: "#38bdf8" }}>-{supportReductionHrs} Hours Resolution</strong>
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
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div className="kpi-card-v2 emerald" style={{ padding: 18 }}>
            <span className="kpi-label">Accounts Saved</span>
            <div className="kpi-value" style={{ color: "#34d399", fontSize: 24 }}>
              +{simulation.savedCustomers} Customers
            </div>
            <div className="kpi-subtext">Prevented from active churn</div>
          </div>

          <div className="kpi-card-v2 cyan" style={{ padding: 18 }}>
            <span className="kpi-label">Retained 12M LTV</span>
            <div className="kpi-value" style={{ color: "#38bdf8", fontSize: 24 }}>
              {formatCurrency(simulation.revenueSaved)}
            </div>
            <div className="kpi-subtext">Cumulative protected revenue</div>
          </div>

          <div className="kpi-card-v2 amber" style={{ gridColumn: "span 2", padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span className="kpi-label">Projected Campaign ROI Multiple</span>
                <div className="kpi-value" style={{ color: "#f59e0b", fontSize: 28, margin: "4px 0" }}>
                  {simulation.roiMultiple}x Return
                </div>
                <div className="kpi-subtext">Calculated net of discount coupon expenses</div>
              </div>
              <button
                className="btn-predict"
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
