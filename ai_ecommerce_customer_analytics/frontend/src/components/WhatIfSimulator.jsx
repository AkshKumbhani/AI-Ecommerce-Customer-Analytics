import React, { useState, useMemo } from "react";
import { Line } from "react-chartjs-2";
import { Sliders, Award, Sparkles, CheckCircle2, TrendingUp } from "lucide-react";
import { calculateWhatIfImpact, computeDiscountSensitivityCurve } from "../mockData";

export default function WhatIfSimulator({ customers, formatCurrency }) {
  const [discountPct, setDiscountPct] = useState(15);
  const [supportReductionHrs, setSupportReductionHrs] = useState(12);
  const [isScheduled, setIsScheduled] = useState(false);

  const simulation = useMemo(
    () => calculateWhatIfImpact(customers, discountPct, supportReductionHrs),
    [customers, discountPct, supportReductionHrs]
  );

  const sensitivityCurve = useMemo(
    () => computeDiscountSensitivityCurve(customers, supportReductionHrs),
    [customers, supportReductionHrs]
  );

  const chartData = {
    labels: sensitivityCurve.map((p) => p.discount),
    datasets: [
      {
        label: "Net Incremental Profit (Post Margin Erosion)",
        data: sensitivityCurve.map((p) => p.netProfit),
        borderColor: "#2563eb",
        backgroundColor: "rgba(37, 99, 235, 0.10)",
        fill: true,
        tension: 0.3,
        borderWidth: 2.5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => ` Net Profit: ${formatCurrency(ctx.raw)}`,
        },
      },
    },
    scales: {
      x: { title: { display: true, text: "Retention Discount %", font: { size: 11, weight: 700 } }, grid: { display: false } },
      y: {
        ticks: {
          callback: (v) => (Math.abs(v) >= 1000 ? `${Math.round(v / 1000)}k` : v),
        },
      },
    },
  };

  const handleDeploy = () => {
    setIsScheduled(true);
    setTimeout(() => setIsScheduled(false), 3000);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div className="glass-panel" style={{ border: "1px solid #bfdbfe", padding: "18px", width: "100%", boxSizing: "border-box" }}>
        <div className="panel-header-v2">
          <div className="panel-title-group">
            <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>
              <Sliders size={17} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />
              Unit-Economics Retention & Profit Simulator
            </h3>
            <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>
              Models retention elasticity across {simulation.targetedAtRisk.toLocaleString()} at-risk accounts factoring gross margin erosion & support SLA costs
            </p>
          </div>
          <span className="hero-status-pill"><Award size={13} /> Elasticity Calibrated</span>
        </div>

        <div className="simulator-grid" style={{ width: "100%", minWidth: 0, alignItems: "stretch" }}>
          {/* Sliders */}
          <div className="simulator-slider-box" style={{ width: "100%", minWidth: 0, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className="slider-group">
              <div className="slider-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Retention Discount</span>
                <strong style={{ color: "#2563eb", fontSize: 14 }}>{discountPct}% Off</strong>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="5"
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                style={{ width: "100%", cursor: "pointer" }}
              />
              <span style={{ fontSize: 11, color: "#64748b", display: "block", marginTop: 4 }}>
                Diminishing marginal uplift above 20% due to margin compression
              </span>
            </div>

            <div className="slider-group" style={{ marginTop: 20 }}>
              <div className="slider-label" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#1e293b" }}>Support SLA Speedup</span>
                <strong style={{ color: "#0284c7", fontSize: 14 }}>-{supportReductionHrs} Hours</strong>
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
                Priority triage reduces churn without discounting gross margin
              </span>
            </div>
          </div>

          {/* KPI Output Cards */}
          <div className="simulator-results-box" style={{ width: "100%", minWidth: 0 }}>
            <div className="kpi-card-v2 emerald" style={{ padding: "14px 16px", minWidth: 0 }}>
              <span className="kpi-label">Accounts Saved</span>
              <div className="kpi-value" style={{ color: "#059669", fontSize: "clamp(18px, 4vw, 22px)", margin: "4px 0" }}>
                +{simulation.savedCustomers.toLocaleString()}
              </div>
              <div className="kpi-subtext">of {simulation.targetedAtRisk.toLocaleString()} at-risk</div>
            </div>

            <div className="kpi-card-v2 cyan" style={{ padding: "14px 16px", minWidth: 0 }}>
              <span className="kpi-label">Net Incremental Profit</span>
              <div className="kpi-value" style={{ color: "#0284c7", fontSize: "clamp(18px, 4vw, 22px)", margin: "4px 0" }}>
                {formatCurrency(simulation.netProfit)}
              </div>
              <div className="kpi-subtext">After coupon + ops cost ({formatCurrency(simulation.campaignCost)})</div>
            </div>

            <div className="kpi-card-v2 amber simulator-roi-card" style={{ padding: "16px", minWidth: 0 }}>
              <div className="simulator-roi-inner" style={{ width: "100%" }}>
                <div style={{ minWidth: 0 }}>
                  <span className="kpi-label">Net Campaign ROI Multiple</span>
                  <div className="kpi-value" style={{ color: "#d97706", fontSize: "clamp(20px, 4vw, 25px)", margin: "4px 0" }}>
                    {simulation.roiMultiple}x Net Return
                  </div>
                  <div className="kpi-subtext">Retained 12M LTV Pool: {formatCurrency(simulation.revenueSaved)}</div>
                </div>
                <button
                  className="btn-predict"
                  style={{
                    width: "100%",
                    maxWidth: "100%",
                    marginTop: 8,
                    padding: "10px 14px",
                    fontSize: 12,
                    justifyContent: "center",
                    background: isScheduled ? "#059669" : undefined,
                  }}
                  onClick={handleDeploy}
                >
                  {isScheduled ? (
                    <>
                      <CheckCircle2 size={14} /> Queued for {simulation.savedCustomers} Accounts
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} /> Export Retention Playbook
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profit Sensitivity Curve */}
      <div className="glass-panel" style={{ padding: "18px" }}>
        <div className="panel-header-v2">
          <div className="panel-title-group">
            <h3>
              <TrendingUp size={16} color="#2563eb" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />
              Discount Elasticity & Net Profit Optimization Curve
            </h3>
            <p>Identifies optimal coupon threshold before margin erosion outweighs retention gains</p>
          </div>
        </div>
        <div style={{ height: "230px", position: "relative" }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}
