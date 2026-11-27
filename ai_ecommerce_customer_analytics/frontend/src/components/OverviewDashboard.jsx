import React from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import { CHANNELS, COHORT_RETENTION_DATA } from "../mockData";
import { BarChart3, PieChart, Layers, Calendar } from "lucide-react";

export default function OverviewDashboard({ customers, currency, formatCurrency }) {
  // RFM Segmentation counts
  const segmentCounts = customers.reduce((acc, c) => {
    acc[c.segment] = (acc[c.segment] || 0) + 1;
    return acc;
  }, {});

  const doughnutData = {
    labels: Object.keys(segmentCounts),
    datasets: [
      {
        data: Object.values(segmentCounts),
        backgroundColor: [
          "#6366f1", // VIP Champion
          "#10b981", // Loyal Customer
          "#06b6d4", // Recent Buyer
          "#f59e0b", // At Risk Customer
          "#f43f5e", // High Churn Risk
          "#8b5cf6",
        ],
        borderColor: "#0f172a",
        borderWidth: 2,
      },
    ],
  };

  const channelSpend = CHANNELS.map((ch) => {
    const channelCusts = customers.filter((c) => c.acquisition_channel === ch.name);
    return channelCusts.reduce((sum, c) => sum + c.total_spend, 0);
  });

  const barData = {
    labels: CHANNELS.map((ch) => ch.name),
    datasets: [
      {
        label: `Revenue (${currency.symbol})`,
        data: channelSpend.map((val) => Math.round(val * currency.rate)),
        backgroundColor: "rgba(99, 102, 241, 0.75)",
        hoverBackgroundColor: "#818cf8",
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#94a3b8", font: { family: "Inter", size: 11 } },
      },
    },
    scales: {
      x: { ticks: { color: "#64748b" }, grid: { color: "rgba(255, 255, 255, 0.05)" } },
      y: { ticks: { color: "#64748b" }, grid: { color: "rgba(255, 255, 255, 0.05)" } },
    },
  };

  return (
    <div className="overview-tab-container">
      {/* Visual Analytics Charts Row */}
      <div className="dashboard-grid">
        <div className="col-6 glass-panel">
          <div className="panel-header-v2">
            <div className="panel-title-group">
              <h3><PieChart size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#818cf8" }} /> Behavioral RFM Segmentation</h3>
              <p>Dynamic clustering based on Recency, Frequency & Monetary Value</p>
            </div>
            <span className="tab-badge">ML Clustered</span>
          </div>
          <div style={{ height: "280px" }}>
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="col-6 glass-panel">
          <div className="panel-header-v2">
            <div className="panel-title-group">
              <h3><BarChart3 size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#38bdf8" }} /> Acquisition Channel Economics</h3>
              <p>Gross revenue attribution across primary marketing channels</p>
            </div>
            <span className="tab-badge">ROI Verified</span>
          </div>
          <div style={{ height: "280px" }}>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Cohort Retention Heatmap (Executive Grade) */}
      <div className="glass-panel" style={{ marginTop: 20 }}>
        <div className="panel-header-v2">
          <div className="panel-title-group">
            <h3><Calendar size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#10b981" }} /> Month-over-Month Retention Cohort Matrix</h3>
            <p>Percentage of users retained after initial acquisition signup month</p>
          </div>
          <span className="hero-status-pill"><span className="status-dot-pulse"></span> 91% Peak M1</span>
        </div>

        <div className="data-table-container">
          <table className="cohort-matrix">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Acquisition Cohort</th>
                <th>New Users</th>
                <th>Month 0</th>
                <th>Month 1</th>
                <th>Month 2</th>
                <th>Month 3</th>
                <th>Month 4</th>
                <th>Month 5</th>
              </tr>
            </thead>
            <tbody>
              {COHORT_RETENTION_DATA.map((row) => (
                <tr key={row.cohort}>
                  <td style={{ textAlign: "left", fontWeight: 700, color: "#f8fafc" }}>{row.cohort}</td>
                  <td style={{ color: "#38bdf8" }}>{row.users.toLocaleString()}</td>
                  <td className="cohort-cell" style={{ background: "rgba(16, 185, 129, 0.4)", color: "#34d399" }}>{row.m0}%</td>
                  <td className="cohort-cell" style={{ background: `rgba(16, 185, 129, ${row.m1 / 220})`, color: "#34d399" }}>{row.m1}%</td>
                  <td className="cohort-cell" style={{ background: `rgba(16, 185, 129, ${row.m2 / 240})`, color: "#34d399" }}>{row.m2}%</td>
                  <td className="cohort-cell" style={{ background: `rgba(56, 189, 248, ${row.m3 / 250})`, color: "#38bdf8" }}>{row.m3}%</td>
                  <td className="cohort-cell" style={{ background: `rgba(99, 102, 241, ${row.m4 / 260})`, color: "#a5b4fc" }}>{row.m4}%</td>
                  <td className="cohort-cell" style={{ background: `rgba(244, 63, 94, ${row.m5 / 270})`, color: "#fda4af" }}>{row.m5}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
