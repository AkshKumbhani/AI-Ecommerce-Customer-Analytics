import { useEffect, useState, useMemo } from "react";
import "./App.css";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import {
  Users,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  Sparkles,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  ArrowUpDown,
  ShoppingBag,
  ExternalLink,
  BarChart3,
} from "lucide-react";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// Preset customer examples for 1-click recruiter evaluation
const PRESET_CUSTOMERS = [
  { id: "10001", label: "Active Mobile Buyer", expected: "Low Risk" },
  { id: "10003", label: "Inactive 105+ Days", expected: "At Risk" },
  { id: "10014", label: "High Support / Inactive", expected: "High Churn" },
  { id: "10025", label: "High Value Regular", expected: "VIP / Stable" },
];

function App() {
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "ai-studio" | "customers"
  const [customers, setCustomers] = useState([]);
  const [segments, setSegments] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [customerId, setCustomerId] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState("");

  // Table controls
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSegmentFilter, setSelectedSegmentFilter] = useState("All");
  const [sortField, setSortField] = useState("customer_id");
  const [sortAscending, setSortAscending] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const customersPerPage = 15;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [customerRes, segmentRes, summaryRes] = await Promise.allSettled([
        fetch(`${API_URL}/customers`),
        fetch(`${API_URL}/segments`),
        fetch(`${API_URL}/summary`),
      ]);

      if (customerRes.status === "fulfilled" && customerRes.value.ok) {
        const custData = await customerRes.value.json();
        setCustomers(Array.isArray(custData) ? custData : []);
      } else {
        throw new Error("Unable to load customer data from backend.");
      }

      if (segmentRes.status === "fulfilled" && segmentRes.value.ok) {
        const segData = await segmentRes.value.json();
        setSegments(Array.isArray(segData) ? segData : []);
      }

      if (summaryRes.status === "fulfilled" && summaryRes.value.ok) {
        const sumData = await summaryRes.value.json();
        setSummaryData(sumData);
      }
    } catch (err) {
      console.error(err);
      setError(
        "Backend server connection error. Please ensure the FastAPI backend is running on http://127.0.0.1:8000"
      );
      setCustomers([]);
      setSegments([]);
    } finally {
      setLoading(false);
    }
  };

  // Combine customer attributes with segment calculations
  const combinedCustomers = useMemo(() => {
    const segmentMap = new Map(segments.map((s) => [s.customer_id, s.segment]));
    return customers.map((c) => ({
      ...c,
      segment: segmentMap.get(c.customer_id) || "Regular",
    }));
  }, [customers, segments]);

  // Derived KPI metrics
  const totalCustomersCount = customers.length;
  const totalRevenue = useMemo(() => {
    if (summaryData?.total_revenue) return summaryData.total_revenue;
    return customers.reduce((acc, curr) => acc + (Number(curr.total_spend) || 0), 0);
  }, [customers, summaryData]);

  const avgOrderValue = useMemo(() => {
    if (summaryData?.average_order_value) return summaryData.average_order_value;
    if (!customers.length) return 0;
    const totalAov = customers.reduce(
      (acc, curr) => acc + (Number(curr.avg_order_value) || 0),
      0
    );
    return totalAov / customers.length;
  }, [customers, summaryData]);

  const segmentCounts = useMemo(() => {
    const counts = { VIP: 0, Regular: 0, "At Risk": 0, "Churn Risk": 0 };
    combinedCustomers.forEach((c) => {
      if (counts[c.segment] !== undefined) counts[c.segment]++;
      else counts.Regular++;
    });
    return counts;
  }, [combinedCustomers]);

  const churnRate = useMemo(() => {
    if (!customers.length) return 0;
    const churnedCount = customers.filter((c) => c.churned === 1).length;
    return ((churnedCount / customers.length) * 100).toFixed(1);
  }, [customers]);

  // Channel Breakdown Data for Bar Chart
  const channelData = useMemo(() => {
    const counts = {};
    customers.forEach((c) => {
      const ch = c.acquisition_channel || "Direct";
      counts[ch] = (counts[ch] || 0) + 1;
    });
    return counts;
  }, [customers]);

  // Handle AI Churn Prediction
  const handlePredict = async (targetId) => {
    const idToPredict = targetId || customerId;
    if (!idToPredict || !String(idToPredict).trim()) {
      setError("Please enter a valid Customer ID.");
      return;
    }

    try {
      setPredicting(true);
      setPrediction(null);
      setError("");

      const response = await fetch(`${API_URL}/predict/${idToPredict.trim()}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Customer ID ${idToPredict} not found in database.`);
        }
        throw new Error("Unable to retrieve AI prediction from model.");
      }

      const data = await response.json();
      
      // Look up customer detail to show context
      const matched = combinedCustomers.find(
        (c) => String(c.customer_id) === String(idToPredict)
      );

      setPrediction({
        ...data,
        customerDetails: matched || null,
      });

      // If called from table, switch tab to AI studio
      if (targetId) {
        setCustomerId(String(targetId));
        setActiveTab("ai-studio");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Prediction failed.");
    } finally {
      setPredicting(false);
    }
  };

  // Filter & Sort Customers Table
  const filteredCustomers = useMemo(() => {
    return combinedCustomers.filter((cust) => {
      const matchSearch =
        searchTerm === "" ||
        String(cust.customer_id).includes(searchTerm) ||
        (cust.city && cust.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (cust.acquisition_channel &&
          cust.acquisition_channel.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchSegment =
        selectedSegmentFilter === "All" || cust.segment === selectedSegmentFilter;

      return matchSearch && matchSegment;
    });
  }, [combinedCustomers, searchTerm, selectedSegmentFilter]);

  const sortedCustomers = useMemo(() => {
    return [...filteredCustomers].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === "string") {
        return sortAscending
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortAscending ? (valA || 0) - (valB || 0) : (valB || 0) - (valA || 0);
    });
  }, [filteredCustomers, sortField, sortAscending]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sortedCustomers.length / customersPerPage));
  const startIndex = (currentPage - 1) * customersPerPage;
  const paginatedCustomers = sortedCustomers.slice(
    startIndex,
    startIndex + customersPerPage
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAscending(!sortAscending);
    } else {
      setSortField(field);
      setSortAscending(true);
    }
  };

  // Export to CSV Function
  const exportToCSV = () => {
    if (!sortedCustomers.length) return;
    const headers = [
      "Customer ID",
      "Age",
      "City",
      "Device",
      "Acquisition Channel",
      "Orders",
      "Total Spend",
      "Avg Order Value",
      "Days Since Purchase",
      "Segment",
      "Churn Status",
    ];

    const rows = sortedCustomers.map((c) => [
      c.customer_id,
      c.age ?? "N/A",
      c.city ?? "N/A",
      c.device ?? "N/A",
      c.acquisition_channel ?? "N/A",
      c.orders ?? 0,
      c.total_spend ?? 0,
      c.avg_order_value ?? 0,
      c.last_purchase_days ?? 0,
      c.segment ?? "Regular",
      c.churned === 1 ? "Churned" : "Active",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_analytics_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Doughnut Chart Configuration
  const doughnutData = {
    labels: ["VIP", "Regular", "At Risk", "Churn Risk"],
    datasets: [
      {
        data: [
          segmentCounts.VIP,
          segmentCounts.Regular,
          segmentCounts["At Risk"],
          segmentCounts["Churn Risk"],
        ],
        backgroundColor: ["#7c3aed", "#2563eb", "#d97706", "#e11d48"],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 6,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: 600 },
          padding: 16,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function (ctx) {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
            const val = ctx.raw;
            const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0;
            return ` ${ctx.label}: ${val.toLocaleString()} (${pct}%)`;
          },
        },
      },
    },
    cutout: "68%",
  };

  // Channel Bar Chart Configuration
  const channelBarData = {
    labels: Object.keys(channelData),
    datasets: [
      {
        label: "Customers by Channel",
        data: Object.values(channelData),
        backgroundColor: [
          "rgba(37, 99, 235, 0.85)",
          "rgba(124, 58, 237, 0.85)",
          "rgba(16, 185, 129, 0.85)",
          "rgba(245, 158, 11, 0.85)",
        ],
        borderRadius: 8,
      },
    ],
  };

  const channelBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        grid: { color: "#f1f5f9" },
        ticks: { font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } },
      },
    },
  };

  // Helper for Recommendation
  const getAIRecommendation = (risk, prob) => {
    if (risk === "High" || prob >= 70) {
      return {
        title: "Immediate Win-Back Campaign Required",
        action:
          "Trigger a high-urgency personalized 20% retention discount, assign an outreach ticket to customer success, and re-engage via SMS/WhatsApp with top recommended products.",
        badge: "Urgent Retention",
      };
    } else if (risk === "Medium" || prob >= 40) {
      return {
        title: "Proactive Engagement & Re-activation",
        action:
          "Send personalized cart abandonment / new arrival recommendations, provide free shipping incentives, and conduct an automated satisfaction survey.",
        badge: "Moderate Attention",
      };
    } else {
      return {
        title: "Loyalty Upsell & Referral Target",
        action:
          "Customer demonstrates strong loyalty. Recommend cross-selling premium subscriptions, offering VIP Tier loyalty rewards, and prompting for product reviews.",
        badge: "Healthy Account",
      };
    }
  };

  return (
    <div className="app">
      {/* TOP NAVIGATION BAR */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="brand-section">
            <div className="brand-logo-badge">
              <Sparkles size={22} />
            </div>
            <div className="brand-text">
              <h1>CustomerPulse AI</h1>
              <p>E-Commerce Analytics & Machine Learning Churn Studio</p>
            </div>
          </div>

          <div className="nav-badges">
            <div className="status-pill">
              <span className="pulse-dot"></span>
              FastAPI & Scikit-Learn Online
            </div>
            <div className="tech-tag">
              <Activity size={13} />
              ML Pipeline v1.0
            </div>
          </div>
        </div>
      </nav>

      {/* VIEW TABS BAR */}
      <div className="tabs-bar">
        <div className="tabs-container">
          <button
            className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <Activity size={16} />
            Overview Dashboard
          </button>
          <button
            className={`tab-btn ${activeTab === "ai-studio" ? "active" : ""}`}
            onClick={() => setActiveTab("ai-studio")}
          >
            <Zap size={16} />
            AI Churn Prediction Studio
          </button>
          <button
            className={`tab-btn ${activeTab === "customers" ? "active" : ""}`}
            onClick={() => setActiveTab("customers")}
          >
            <Users size={16} />
            Customer Explorer ({customers.length})
          </button>
          <button
            className={`tab-btn ${activeTab === "powerbi" ? "active" : ""}`}
            onClick={() => setActiveTab("powerbi")}
          >
            <BarChart3 size={16} />
            Power BI Report
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="container">
        {/* ERROR NOTIFICATION */}
        {error && (
          <div className="error-alert">
            <AlertTriangle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading real-time customer data & machine learning models...</p>
          </div>
        ) : (
          <>
            {/* HERO BANNER */}
            <section className="hero-banner">
              <div className="hero-content">
                <h2>AI-Powered Customer Intelligence & Churn Prevention</h2>
                <p>
                  End-to-end predictive analytics platform leveraging machine learning
                  to segment e-commerce shoppers, quantify churn risk probabilities, and
                  automate retention strategies in real time.
                </p>
                <div className="hero-stats-inline">
                  <div className="hero-stat-item">
                    <ShieldCheck size={20} color="#34d399" />
                    <div>
                      <strong>Logistic Regression ML</strong>
                      <span>Trained Pipeline</span>
                    </div>
                  </div>
                  <div className="hero-stat-item">
                    <TrendingUp size={20} color="#60a5fa" />
                    <div>
                      <strong>₹{(totalRevenue / 10000000).toFixed(2)} Cr</strong>
                      <span>Analyzed Spend</span>
                    </div>
                  </div>
                  <div className="hero-stat-item">
                    <Users size={20} color="#c084fc" />
                    <div>
                      <strong>{totalCustomersCount.toLocaleString()}</strong>
                      <span>Tracked Customers</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* KPI METRIC CARDS */}
            <section className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-header">
                  <span className="kpi-title">Total Customers</span>
                  <div className="kpi-icon-badge blue">
                    <Users size={20} />
                  </div>
                </div>
                <div className="kpi-value">{totalCustomersCount.toLocaleString()}</div>
                <div className="kpi-subtext positive">
                  <TrendingUp size={14} /> Active Database
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-header">
                  <span className="kpi-title">Total Revenue</span>
                  <div className="kpi-icon-badge emerald">
                    <DollarSign size={20} />
                  </div>
                </div>
                <div className="kpi-value">
                  ₹{Number(totalRevenue).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                </div>
                <div className="kpi-subtext positive">
                  <TrendingUp size={14} /> Gross Platform Spend
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-header">
                  <span className="kpi-title">Avg Order Value</span>
                  <div className="kpi-icon-badge purple">
                    <ShoppingBag size={20} />
                  </div>
                </div>
                <div className="kpi-value">
                  ₹{Number(avgOrderValue).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </div>
                <div className="kpi-subtext">Across All Cohorts</div>
              </div>

              <div className="kpi-card">
                <div className="kpi-header">
                  <span className="kpi-title">VIP Segment</span>
                  <div className="kpi-icon-badge purple">
                    <ShieldCheck size={20} />
                  </div>
                </div>
                <div className="kpi-value">{segmentCounts.VIP.toLocaleString()}</div>
                <div className="kpi-subtext positive">
                  {totalCustomersCount > 0
                    ? ((segmentCounts.VIP / totalCustomersCount) * 100).toFixed(1)
                    : 0}
                  % of total base
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-header">
                  <span className="kpi-title">Churn Rate</span>
                  <div className="kpi-icon-badge rose">
                    <AlertTriangle size={20} />
                  </div>
                </div>
                <div className="kpi-value">{churnRate}%</div>
                <div className="kpi-subtext warning">Historical Benchmark</div>
              </div>
            </section>

            {/* TAB 1: OVERVIEW DASHBOARD */}
            {activeTab === "overview" && (
              <>
                <div className="dashboard-grid-2col">
                  {/* Segmentation Donut Chart */}
                  <div className="card-panel">
                    <div className="panel-header">
                      <div>
                        <h3>
                          <Users size={18} color="#2563eb" /> Customer Segmentation
                        </h3>
                        <p className="panel-subtitle">
                          RFM-driven customer behavioral segmentation
                        </p>
                      </div>
                    </div>
                    <div className="chart-wrapper-square">
                      <Doughnut data={doughnutData} options={doughnutOptions} />
                    </div>

                    <div className="segment-cards-row">
                      <div className="segment-mini-card vip">
                        <span>VIP Tier</span>
                        <strong>{segmentCounts.VIP}</strong>
                      </div>
                      <div className="segment-mini-card regular">
                        <span>Regular</span>
                        <strong>{segmentCounts.Regular}</strong>
                      </div>
                      <div className="segment-mini-card at-risk">
                        <span>At Risk</span>
                        <strong>{segmentCounts["At Risk"]}</strong>
                      </div>
                      <div className="segment-mini-card churn-risk">
                        <span>Churn Risk</span>
                        <strong>{segmentCounts["Churn Risk"]}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Acquisition Channel Distribution */}
                  <div className="card-panel">
                    <div className="panel-header">
                      <div>
                        <h3>
                          <TrendingUp size={18} color="#7c3aed" /> Acquisition Channels
                        </h3>
                        <p className="panel-subtitle">
                          Customer volume distribution across marketing sources
                        </p>
                      </div>
                    </div>
                    <div className="chart-wrapper-square">
                      <Bar data={channelBarData} options={channelBarOptions} />
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB 2 / EMBEDDED: AI CHURN PREDICTION STUDIO */}
            {(activeTab === "ai-studio" || activeTab === "overview") && (
              <section className="ai-studio-card">
                <div className="panel-header">
                  <div>
                    <span className="ai-header-badge">
                      <Zap size={13} /> Machine Learning Studio
                    </span>
                    <h3>AI Customer Churn Risk Predictor</h3>
                    <p className="panel-subtitle">
                      Enter any Customer ID or select a sample profile to simulate real-time ML risk scoring.
                    </p>
                  </div>
                </div>

                {/* Preset Fast Picker */}
                <div className="presets-container">
                  <span className="presets-label">⚡ Quick Demo Profiles:</span>
                  {PRESET_CUSTOMERS.map((preset) => (
                    <button
                      key={preset.id}
                      className="preset-chip"
                      onClick={() => {
                        setCustomerId(preset.id);
                        handlePredict(preset.id);
                      }}
                    >
                      <span>ID #{preset.id}</span>
                      <small style={{ color: "#64748b" }}>({preset.label})</small>
                    </button>
                  ))}
                </div>

                {/* Input Form */}
                <div className="ai-form-container">
                  <div className="ai-input-group">
                    <input
                      type="number"
                      className="ai-input"
                      placeholder="Enter Customer ID (e.g., 10001, 10015...)"
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handlePredict()}
                    />
                    <button
                      className="btn-predict"
                      onClick={() => handlePredict()}
                      disabled={predicting}
                    >
                      {predicting ? (
                        <>Predicting Risk...</>
                      ) : (
                        <>
                          <Sparkles size={16} /> Evaluate Churn Risk
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* PREDICTION RESULTS VISUAL CARD */}
                {prediction && (
                  <div className="prediction-result-card">
                    <div className="result-card-header">
                      <div>
                        <h3 style={{ fontSize: "18px", fontWeight: "700" }}>
                          Risk Evaluation for Customer #{prediction.customer_id}
                        </h3>
                        {prediction.customerDetails && (
                          <p style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>
                            Location: <b>{prediction.customerDetails.city || "Unknown"}</b> | Channel:{" "}
                            <b>{prediction.customerDetails.acquisition_channel || "Direct"}</b> | Segment:{" "}
                            <b>{prediction.customerDetails.segment}</b>
                          </p>
                        )}
                      </div>
                      <div
                        className={`risk-badge-large ${
                          prediction.risk_level === "High"
                            ? "high"
                            : prediction.risk_level === "Medium"
                            ? "medium"
                            : "low"
                        }`}
                      >
                        <AlertTriangle size={16} />
                        {prediction.risk_level} Churn Risk
                      </div>
                    </div>

                    <div className="result-metrics-grid">
                      <div className="result-metric-box">
                        <span>Churn Probability</span>
                        <strong
                          style={{
                            color:
                              prediction.risk_level === "High"
                                ? "#e11d48"
                                : prediction.risk_level === "Medium"
                                ? "#d97706"
                                : "#059669",
                          }}
                        >
                          {(Number(prediction.churn_probability) * 100).toFixed(1)}%
                        </strong>
                        <div className="meter-container">
                          <div
                            className={`meter-bar ${
                              prediction.risk_level === "High"
                                ? "high"
                                : prediction.risk_level === "Medium"
                                ? "medium"
                                : "low"
                            }`}
                            style={{
                              width: `${Math.min(
                                100,
                                Math.max(8, Number(prediction.churn_probability) * 100)
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>

                      <div className="result-metric-box">
                        <span>Customer Activity</span>
                        <strong>
                          {prediction.customerDetails
                            ? `${prediction.customerDetails.orders || 0} orders`
                            : "Recorded"}
                        </strong>
                        <small style={{ color: "#64748b", fontSize: "12px", display: "block" }}>
                          Last Purchase:{" "}
                          {prediction.customerDetails?.last_purchase_days ?? "N/A"} days ago
                        </small>
                      </div>

                      <div className="result-metric-box">
                        <span>Lifetime Spend</span>
                        <strong>
                          ₹
                          {Number(
                            prediction.customerDetails?.total_spend || 0
                          ).toLocaleString("en-IN")}
                        </strong>
                        <small style={{ color: "#64748b", fontSize: "12px", display: "block" }}>
                          Avg Order: ₹
                          {Number(
                            prediction.customerDetails?.avg_order_value || 0
                          ).toFixed(0)}
                        </small>
                      </div>
                    </div>

                    {/* AI Strategic Action Plan */}
                    {(() => {
                      const rec = getAIRecommendation(
                        prediction.risk_level,
                        Number(prediction.churn_probability) * 100
                      );
                      return (
                        <div className="ai-recommendation-box">
                          <div className="recommendation-icon">
                            <Sparkles size={20} />
                          </div>
                          <div className="recommendation-text">
                            <h4>AI Recommended Action: {rec.title}</h4>
                            <p>{rec.action}</p>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </section>
            )}

            {/* TAB 3 / TABLE: CUSTOMER DATA EXPLORER */}
            {(activeTab === "customers" || activeTab === "overview") && (
              <section className="table-panel">
                <div className="panel-header">
                  <div>
                    <h3>
                      <Users size={18} color="#2563eb" /> Customer Directory & Insights
                    </h3>
                    <p className="panel-subtitle">
                      Search, filter by segment, sort metrics, and launch instant AI evaluations.
                    </p>
                  </div>

                  <button className="btn-export" onClick={exportToCSV}>
                    <Download size={15} /> Export Dataset (.CSV)
                  </button>
                </div>

                {/* Toolbar */}
                <div className="table-toolbar">
                  <div className="search-input-wrapper">
                    <Search className="search-icon" size={16} />
                    <input
                      type="text"
                      className="search-input"
                      placeholder="Search by ID, City, or Marketing Channel..."
                      value={searchTerm}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                      }}
                    />
                  </div>

                  <div className="filter-group">
                    {["All", "VIP", "Regular", "At Risk", "Churn Risk"].map((seg) => (
                      <button
                        key={seg}
                        className={`filter-btn ${
                          selectedSegmentFilter === seg ? "active" : ""
                        }`}
                        onClick={() => {
                          setSelectedSegmentFilter(seg);
                          setCurrentPage(1);
                        }}
                      >
                        {seg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Data Table */}
                <div className="table-responsive">
                  <table className="modern-table">
                    <thead>
                      <tr>
                        <th
                          className="sortable"
                          onClick={() => handleSort("customer_id")}
                        >
                          Customer ID <ArrowUpDown size={12} style={{ marginLeft: 4 }} />
                        </th>
                        <th>Age / City</th>
                        <th>Segment</th>
                        <th
                          className="sortable"
                          onClick={() => handleSort("orders")}
                        >
                          Orders <ArrowUpDown size={12} style={{ marginLeft: 4 }} />
                        </th>
                        <th
                          className="sortable"
                          onClick={() => handleSort("total_spend")}
                        >
                          Total Spend <ArrowUpDown size={12} style={{ marginLeft: 4 }} />
                        </th>
                        <th
                          className="sortable"
                          onClick={() => handleSort("last_purchase_days")}
                        >
                          Last Purchase <ArrowUpDown size={12} style={{ marginLeft: 4 }} />
                        </th>
                        <th>Device / Channel</th>
                        <th>AI Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedCustomers.length > 0 ? (
                        paginatedCustomers.map((cust) => (
                          <tr key={cust.customer_id}>
                            <td>
                              <strong style={{ color: "#0f172a", fontFamily: "var(--font-mono)" }}>
                                #{cust.customer_id}
                              </strong>
                            </td>
                            <td>
                              <div>{cust.age ? `${cust.age} yrs` : "N/A"}</div>
                              <small style={{ color: "#64748b" }}>{cust.city || "India"}</small>
                            </td>
                            <td>
                              <span
                                className={`badge-pill ${
                                  cust.segment === "VIP"
                                    ? "vip"
                                    : cust.segment === "At Risk"
                                    ? "at-risk"
                                    : cust.segment === "Churn Risk"
                                    ? "churn-risk"
                                    : "regular"
                                }`}
                              >
                                {cust.segment}
                              </span>
                            </td>
                            <td>
                              <strong>{cust.orders}</strong>
                            </td>
                            <td>
                              <strong style={{ color: "#0f172a" }}>
                                ₹{Number(cust.total_spend || 0).toLocaleString("en-IN")}
                              </strong>
                            </td>
                            <td>
                              <span
                                style={{
                                  color: cust.last_purchase_days > 90 ? "#e11d48" : "#334155",
                                  fontWeight: cust.last_purchase_days > 90 ? 700 : 500,
                                }}
                              >
                                {cust.last_purchase_days} days
                              </span>
                            </td>
                            <td>
                              <div>{cust.device || "Mobile"}</div>
                              <small style={{ color: "#64748b" }}>
                                {cust.acquisition_channel || "Organic"}
                              </small>
                            </td>
                            <td>
                              <button
                                className="btn-row-action"
                                onClick={() => handlePredict(cust.customer_id)}
                              >
                                <Zap size={13} /> Predict Churn
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" style={{ textAlign: "center", padding: "40px", color: "#64748b" }}>
                            No customer records match your filter criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                <div className="table-footer">
                  <div className="table-stats">
                    Showing <b>{paginatedCustomers.length > 0 ? startIndex + 1 : 0}</b> to{" "}
                    <b>{Math.min(startIndex + customersPerPage, sortedCustomers.length)}</b> of{" "}
                    <b>{sortedCustomers.length.toLocaleString()}</b> customers
                  </div>

                  <div className="pagination-controls">
                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="page-indicator">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      className="page-btn"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* TAB 4: POWER BI REPORT */}
            {activeTab === "powerbi" && (
              <section className="table-panel">
                <div className="panel-header">
                  <div>
                    <span className="ai-header-badge">
                      <BarChart3 size={13} /> Business Intelligence
                    </span>
                    <h3>Power BI Executive Analytics Dashboard</h3>
                    <p className="panel-subtitle">
                      Interactive business intelligence report built with Power BI Desktop & DAX metrics.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <a
                      href="/AI_Ecommerce_Customer_Analytics.pbix"
                      download="AI_Ecommerce_Customer_Analytics.pbix"
                      className="btn-export"
                      style={{ textDecoration: "none" }}
                    >
                      <Download size={14} /> Download .PBIX File
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                    borderRadius: "14px",
                    padding: "32px 24px",
                    color: "white",
                    textAlign: "center",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    marginBottom: "20px",
                  }}
                >
                  <BarChart3 size={48} color="#f59e0b" style={{ margin: "0 auto 16px" }} />
                  <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>
                    Power BI Interactive Analytics Report
                  </h3>
                  <p
                    style={{
                      maxWidth: "650px",
                      margin: "0 auto 20px",
                      fontSize: "14px",
                      color: "#cbd5e1",
                      lineHeight: "1.6",
                    }}
                  >
                    This project includes a complete Power BI dataset and dashboard (
                    <code>AI_Ecommerce_Customer_Analytics.pbix</code>) with RFM customer segmentation,
                    sales trends, and churn analysis.
                  </p>

                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      borderRadius: "10px",
                      padding: "16px",
                      maxWidth: "600px",
                      margin: "0 auto",
                      textAlign: "left",
                    }}
                  >
                    <strong style={{ fontSize: "13px", color: "#93c5fd", display: "block", marginBottom: "8px" }}>
                      💡 How to Embed Live Power BI in this website:
                    </strong>
                    <ol style={{ fontSize: "13px", color: "#e2e8f0", paddingLeft: "18px", lineHeight: "1.6" }}>
                      <li>Open Power BI Desktop & click <b>Publish</b> to Power BI Service.</li>
                      <li>In Power BI Service, click <b>File &gt; Embed report &gt; Publish to web (public)</b>.</li>
                      <li>Copy the generated <code>iframe</code> link and paste it into the project.</li>
                    </ol>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {/* DASHBOARD FOOTER */}
      <footer className="dashboard-footer">
        <div className="footer-inner">
          <div>
            <strong>AI E-Commerce Customer Analytics Platform</strong> | Built with React, FastAPI & Scikit-Learn
          </div>
          <div>Resume Portfolio Project &copy; {new Date().getFullYear()}</div>
        </div>
      </footer>
    </div>
  );
}

export default App;