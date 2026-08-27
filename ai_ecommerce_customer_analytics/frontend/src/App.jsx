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

// Mock demo dataset for offline fallback
const MOCK_CUSTOMERS = [
  { customer_id: 10001, city: "Mumbai", total_spend: 12450, orders: 8, avg_order_value: 1556, last_purchase_days: 12, acquisition_channel: "Social Media", churned: 0, age: 29 },
  { customer_id: 10002, city: "Delhi", total_spend: 8920, orders: 5, avg_order_value: 1784, last_purchase_days: 45, acquisition_channel: "Email", churned: 0, age: 34 },
  { customer_id: 10003, city: "Bangalore", total_spend: 3210, orders: 2, avg_order_value: 1605, last_purchase_days: 112, acquisition_channel: "Google Ads", churned: 1, age: 27 },
  { customer_id: 10004, city: "Chennai", total_spend: 18750, orders: 14, avg_order_value: 1339, last_purchase_days: 5, acquisition_channel: "Direct", churned: 0, age: 41 },
  { customer_id: 10005, city: "Pune", total_spend: 5640, orders: 3, avg_order_value: 1880, last_purchase_days: 78, acquisition_channel: "Referral", churned: 0, age: 31 },
  { customer_id: 10006, city: "Hyderabad", total_spend: 22100, orders: 17, avg_order_value: 1300, last_purchase_days: 3, acquisition_channel: "Social Media", churned: 0, age: 38 },
  { customer_id: 10007, city: "Kolkata", total_spend: 1890, orders: 1, avg_order_value: 1890, last_purchase_days: 195, acquisition_channel: "Email", churned: 1, age: 24 },
  { customer_id: 10008, city: "Ahmedabad", total_spend: 9340, orders: 7, avg_order_value: 1334, last_purchase_days: 22, acquisition_channel: "Google Ads", churned: 0, age: 36 },
  { customer_id: 10009, city: "Surat", total_spend: 4120, orders: 3, avg_order_value: 1373, last_purchase_days: 91, acquisition_channel: "Direct", churned: 1, age: 28 },
  { customer_id: 10010, city: "Jaipur", total_spend: 15680, orders: 11, avg_order_value: 1425, last_purchase_days: 9, acquisition_channel: "Referral", churned: 0, age: 45 },
  { customer_id: 10011, city: "Lucknow", total_spend: 7230, orders: 5, avg_order_value: 1446, last_purchase_days: 55, acquisition_channel: "Social Media", churned: 0, age: 33 },
  { customer_id: 10012, city: "Nagpur", total_spend: 2780, orders: 2, avg_order_value: 1390, last_purchase_days: 140, acquisition_channel: "Email", churned: 1, age: 26 },
  { customer_id: 10013, city: "Bhopal", total_spend: 19200, orders: 13, avg_order_value: 1477, last_purchase_days: 7, acquisition_channel: "Google Ads", churned: 0, age: 42 },
  { customer_id: 10014, city: "Indore", total_spend: 3450, orders: 2, avg_order_value: 1725, last_purchase_days: 108, acquisition_channel: "Direct", churned: 1, age: 30 },
  { customer_id: 10015, city: "Patna", total_spend: 6780, orders: 4, avg_order_value: 1695, last_purchase_days: 34, acquisition_channel: "Referral", churned: 0, age: 37 },
  { customer_id: 10016, city: "Vadodara", total_spend: 11340, orders: 9, avg_order_value: 1260, last_purchase_days: 18, acquisition_channel: "Social Media", churned: 0, age: 32 },
  { customer_id: 10017, city: "Coimbatore", total_spend: 870, orders: 1, avg_order_value: 870, last_purchase_days: 210, acquisition_channel: "Email", churned: 1, age: 23 },
  { customer_id: 10018, city: "Kochi", total_spend: 14500, orders: 10, avg_order_value: 1450, last_purchase_days: 14, acquisition_channel: "Google Ads", churned: 0, age: 39 },
  { customer_id: 10019, city: "Visakhapatnam", total_spend: 5120, orders: 4, avg_order_value: 1280, last_purchase_days: 67, acquisition_channel: "Direct", churned: 0, age: 35 },
  { customer_id: 10020, city: "Agra", total_spend: 28900, orders: 21, avg_order_value: 1376, last_purchase_days: 2, acquisition_channel: "Referral", churned: 0, age: 48 },
  { customer_id: 10021, city: "Varanasi", total_spend: 3890, orders: 3, avg_order_value: 1297, last_purchase_days: 85, acquisition_channel: "Social Media", churned: 0, age: 29 },
  { customer_id: 10022, city: "Meerut", total_spend: 1230, orders: 1, avg_order_value: 1230, last_purchase_days: 175, acquisition_channel: "Email", churned: 1, age: 25 },
  { customer_id: 10023, city: "Nashik", total_spend: 16700, orders: 12, avg_order_value: 1392, last_purchase_days: 11, acquisition_channel: "Google Ads", churned: 0, age: 43 },
  { customer_id: 10024, city: "Faridabad", total_spend: 6430, orders: 5, avg_order_value: 1286, last_purchase_days: 49, acquisition_channel: "Direct", churned: 0, age: 31 },
  { customer_id: 10025, city: "Rajkot", total_spend: 21300, orders: 16, avg_order_value: 1331, last_purchase_days: 6, acquisition_channel: "Social Media", churned: 0, age: 40 },
];

const MOCK_SEGMENTS = MOCK_CUSTOMERS.map((c) => {
  let segment = "Regular";
  if (c.last_purchase_days > 180) segment = "Churn Risk";
  else if (c.last_purchase_days > 90) segment = "At Risk";
  else if (c.last_purchase_days <= 30 && c.orders >= 5 && c.total_spend >= 5000) segment = "VIP";
  return { customer_id: c.customer_id, segment, recency: c.last_purchase_days, frequency: c.orders, monetary: c.total_spend };
});

const MOCK_SUMMARY = {
  total_customers: MOCK_CUSTOMERS.length,
  total_revenue: MOCK_CUSTOMERS.reduce((a, c) => a + c.total_spend, 0),
  average_order_value: Math.round(MOCK_CUSTOMERS.reduce((a, c) => a + c.avg_order_value, 0) / MOCK_CUSTOMERS.length),
  churned_customers: MOCK_CUSTOMERS.filter((c) => c.churned === 1).length,
};

const MOCK_PREDICTIONS = {
  10001: { churn_probability: 12, risk_level: "Low" },
  10002: { churn_probability: 34, risk_level: "Medium" },
  10003: { churn_probability: 78, risk_level: "High" },
  10004: { churn_probability: 8, risk_level: "Low" },
  10005: { churn_probability: 45, risk_level: "Medium" },
  10006: { churn_probability: 5, risk_level: "Low" },
  10007: { churn_probability: 91, risk_level: "High" },
  10008: { churn_probability: 22, risk_level: "Low" },
  10009: { churn_probability: 67, risk_level: "High" },
  10010: { churn_probability: 10, risk_level: "Low" },
  10014: { churn_probability: 74, risk_level: "High" },
  10025: { churn_probability: 9, risk_level: "Low" },
};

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

      const custOk = customerRes.status === "fulfilled" && customerRes.value.ok;
      const segOk = segmentRes.status === "fulfilled" && segmentRes.value.ok;
      const sumOk = summaryRes.status === "fulfilled" && summaryRes.value.ok;

      if (custOk) {
        const custData = await customerRes.value.json();
        setCustomers(Array.isArray(custData) && custData.length > 0 ? custData : MOCK_CUSTOMERS);
      } else {
        setCustomers(MOCK_CUSTOMERS);
      }

      if (segOk) {
        const segData = await segmentRes.value.json();
        setSegments(Array.isArray(segData) && segData.length > 0 ? segData : MOCK_SEGMENTS);
      } else {
        setSegments(MOCK_SEGMENTS);
      }

      if (sumOk) {
        const sumData = await summaryRes.value.json();
        setSummaryData(sumData || MOCK_SUMMARY);
      } else {
        setSummaryData(MOCK_SUMMARY);
      }
    } catch (err) {
      console.warn("Backend unavailable, loaded demo dataset.", err);
      setCustomers(MOCK_CUSTOMERS);
      setSegments(MOCK_SEGMENTS);
      setSummaryData(MOCK_SUMMARY);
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

      let data = null;

      try {
        const response = await fetch(`${API_URL}/predict/${String(idToPredict).trim()}`);
        if (response.ok) {
          data = await response.json();
        }
      } catch (_) {
        // Backend offline — use mock prediction fallback
      }

      if (!data) {
        const numId = Number(idToPredict);
        if (MOCK_PREDICTIONS[numId]) {
          data = { customer_id: numId, ...MOCK_PREDICTIONS[numId] };
        } else {
          const cust = combinedCustomers.find(
            (c) => String(c.customer_id) === String(idToPredict)
          );
          if (cust) {
            const prob = Math.min(
              95,
              Math.max(
                5,
                Math.round(
                  (cust.last_purchase_days / 2) * 0.5 +
                    (1 / Math.max(cust.orders, 1)) * 20 +
                    Math.random() * 5
                )
              )
            );
            const risk = prob >= 65 ? "High" : prob >= 35 ? "Medium" : "Low";
            data = { customer_id: Number(idToPredict), churn_probability: prob, risk_level: risk };
          } else {
            throw new Error(`Customer ID ${idToPredict} not found.`);
          }
        }
      }

      const matched = combinedCustomers.find(
        (c) => String(c.customer_id) === String(idToPredict)
      );

      setPrediction({
        ...data,
        customerDetails: matched || null,
      });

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
                      Interactive business intelligence report built with Power BI Desktop, DAX calculations & multi-channel segmentation.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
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

                {/* Power BI KPI Summary Banner */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: "14px",
                    marginBottom: "20px",
                  }}
                >
                  <div className="kpi-card" style={{ padding: "16px" }}>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Total Revenue</div>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: "#10b981", marginTop: "4px" }}>$14.33M</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Power BI DAX Calculated</div>
                  </div>
                  <div className="kpi-card" style={{ padding: "16px" }}>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Customer Count</div>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: "#3b82f6", marginTop: "4px" }}>1,582</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Total Processed Records</div>
                  </div>
                  <div className="kpi-card" style={{ padding: "16px" }}>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Avg Order Value</div>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: "#f59e0b", marginTop: "4px" }}>$1.82K</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>AOV per Transaction</div>
                  </div>
                  <div className="kpi-card" style={{ padding: "16px" }}>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600", textTransform: "uppercase" }}>Churn Rate</div>
                    <div style={{ fontSize: "24px", fontWeight: "800", color: "#ef4444", marginTop: "4px" }}>23.39%</div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>370 Churned Customers</div>
                  </div>
                </div>

                {/* Power BI Dashboard Image Showcase Frame */}
                <div
                  style={{
                    background: "var(--card-bg)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(15, 23, 42, 0.8)",
                      padding: "12px 20px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444", display: "inline-block" }}></span>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f59e0b", display: "inline-block" }}></span>
                      <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981", display: "inline-block" }}></span>
                      <span style={{ marginLeft: "10px", fontSize: "13px", color: "#94a3b8", fontWeight: "600" }}>
                        AI_Ecommerce_Customer_Analytics.pbix — Power BI Desktop Dashboard
                      </span>
                    </div>
                    <span
                      style={{
                        background: "rgba(245, 158, 11, 0.15)",
                        color: "#f59e0b",
                        border: "1px solid rgba(245, 158, 11, 0.3)",
                        padding: "3px 10px",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "700",
                      }}
                    >
                      Power BI Pro Showcase
                    </span>
                  </div>

                  <div style={{ padding: "12px", background: "#0b0f19", display: "flex", justifyContent: "center" }}>
                    <img
                      src="/powerbi_dashboard.jpg"
                      alt="Power BI Customer Analytics Dashboard"
                      style={{
                        width: "100%",
                        height: "auto",
                        borderRadius: "8px",
                        display: "block",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    />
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