import React from "react";
import { Doughnut, Bar } from "react-chartjs-2";
import { CHANNELS, COHORT_RETENTION_DATA } from "../mockData";
import { BarChart3, PieChart, Calendar } from "lucide-react";

export default function OverviewDashboard({ customers, currency }) {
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

  // Modern Multi-Color Gradient Palette for Channels
  const channelColors = [
    "#3b82f6", // Google Ads
    "#10b981", // Organic Search
    "#8b5cf6", // Social Media
    "#f59e0b", // Email Marketing
    "#06b6d4", // Referral Partner
    "#6366f1", // Direct Brand
  ];

  const maxVal = Math.max(...channelSpend.map((v) => Math.round(v * currency.rate)));

  const barData = {
    labels: CHANNELS.map((ch) => ch.name),
    datasets: [
      {
        label: `Revenue (${currency.symbol})`,
        data: channelSpend.map((val) => Math.round(val * currency.rate)),
        backgroundColor: channelColors,
        borderRadius: 8,
        borderSkipped: false,
        barPercentage: 0.65,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 25,
        bottom: 10,
        left: 5,
        right: 15,
      },
    },
    plugins: {
      legend: {
        display: false, // Cleaner look without duplicate legend
      },
      tooltip: {
        backgroundColor: "#0f172a",
        padding: 10,
        titleFont: { size: 12, weight: 700 },
        bodyFont: { size: 12 },
        callbacks: {
          label: (context) => ` Revenue: ${currency.symbol}${context.raw.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#475569", font: { size: 11, weight: 600 } },
        grid: { display: false },
      },
      y: {
        suggestedMax: Math.round(maxVal * 1.22), // Extra head room so bars never touch or cut at the top
        ticks: {
          color: "#64748b",
          font: { size: 10 },
          callback: (value) => `${currency.symbol}${value >= 1000 ? (value / 1000).toFixed(0) + "k" : value}`,
        },
        grid: { color: "rgba(0, 0, 0, 0.05)" },
      },
    },
  };

  const peakM1 = Math.max(...COHORT_RETENTION_DATA.map((r) => r.m1));

  return (
    <div className="overview-tab-container">
      {/* Visual Analytics Charts Row */}
      <div className="dashboard-grid">
        {/* RFM Segmentation Donut */}
        <div className="col-6 glass-panel">
          <div className="panel-header-v2">
            <div className="panel-title-group">
              <h3>
                <PieChart size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#2563eb" }} /> 
                Behavioral RFM Segmentation
              </h3>
              <p>Quantile RFM clustering across {customers.length.toLocaleString()} accounts</p>
            </div>
            <span className="tab-badge">RFM Quantile</span>
          </div>
          <div style={{ height: "300px", padding: "10px 0" }}>
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Acquisition Channel Bar Chart */}
        <div className="col-6 glass-panel">
          <div className="panel-header-v2">
            <div className="panel-title-group">
              <h3>
                <BarChart3 size={16} style={{ display: "inline", verticalAlign: "middle", marginRight: 6, color: "#0284c7" }} /> 
                Acquisition Channel Revenue Breakdown
              </h3>
              <p>Gross revenue performance across marketing sources ({currency.label})</p>
            </div>
            <span className="tab-badge" style={{ background: "#e0f2fe", color: "#0369a1" }}>ETL Verified</span>
          </div>
          <div style={{ height: "300px", position: "relative" }}>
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
            <p>Computed in Python ETL (`cohort_retention.csv`) across signup cohorts</p>
          </div>
          <span className="hero-status-pill"><span className="status-dot-pulse"></span> {peakM1}% Peak M1</span>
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
