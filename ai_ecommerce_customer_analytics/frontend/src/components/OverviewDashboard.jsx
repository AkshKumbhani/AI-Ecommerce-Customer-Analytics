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
          "#2563eb", // VIP Champion
          "#059669", // Loyal Customer
          "#0284c7", // Recent Buyer
          "#d97706", // At Risk Customer
          "#e11d48", // High Churn Risk
          "#7c3aed",
        ],
        borderColor: "#ffffff",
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
        backgroundColor: "rgba(37, 99, 235, 0.85)",
        hoverBackgroundColor: "#1d4ed8",
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#334155", font: { family: "Inter", size: 11, weight: 600 } },
      },
    },
    scales: {
      x: { ticks: { color: "#64748b" }, grid: { color: "rgba(0, 0, 0, 0.04)" } },
      y: { ticks: { color: "#64748b" }, grid: { color: "rgba(0, 0, 0, 0.04)" } },
    },
  };

  return (
    <div className="overview-tab-container">
      {/* Visual Analytics Charts Row */}
      <div className="dashboard-grid">
        <div className="col-6 glass-panel">
          <div className="panel-header-v2">
            <div className="panel-title-group">
              <h3>
                <PieChart size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#2563eb" }} /> 
                Behavioral RFM Segmentation
              </h3>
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
              <h3>
                <BarChart3 size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#0284c7" }} /> 
                Acquisition Channel Economics
              </h3>
              <p>Gross revenue attribution across primary marketing channels</p>
            </div>
            <span className="tab-badge">ROI Verified</span>
          </div>
          <div style={{ height: "280px" }}>
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Cohort Retention Heatmap */}
      <div className="glass-panel" style={{ marginTop: 20 }}>
        <div className="panel-header-v2">
          <div className="panel-title-group">
            <h3>
              <Calendar size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#059669" }} /> 
              Month-over-Month Retention Cohort Matrix
            </h3>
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
                  <td style={{ textAlign: "left", fontWeight: 700, color: "#0f172a" }}>{row.cohort}</td>
                  <td style={{ color: "#2563eb", fontWeight: 600 }}>{row.users.toLocaleString()}</td>
                  <td className="cohort-cell" style={{ background: "#dcfce7", color: "#15803d" }}>{row.m0}%</td>
                  <td className="cohort-cell" style={{ background: "#e0f2fe", color: "#0369a1" }}>{row.m1}%</td>
                  <td className="cohort-cell" style={{ background: "#f0fdf4", color: "#166534" }}>{row.m2}%</td>
                  <td className="cohort-cell" style={{ background: "#eff6ff", color: "#1d4ed8" }}>{row.m3}%</td>
                  <td className="cohort-cell" style={{ background: "#fef3c7", color: "#b45309" }}>{row.m4}%</td>
                  <td className="cohort-cell" style={{ background: "#ffe4e6", color: "#be123c" }}>{row.m5}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
