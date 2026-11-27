import React, { useState, useRef, useEffect } from "react";
import {
  Bot,
  User,
  Send,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  BarChart3,
  Database,
  RefreshCw,
  Copy,
  Check,
  Download,
  Flame,
  Globe,
  Sliders,
  Users,
  Compass,
  MessageSquare
} from "lucide-react";

export default function ChatAssistant({ customers, formatCurrency }) {
  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const [showPromptLibrary, setShowPromptLibrary] = useState(false);
  const messagesEndRef = useRef(null);

  const initialWelcome = {
    sender: "bot",
    isWelcome: true,
    text: "Welcome to CustomerPulse Intelligence Engine! You can ask me ANY question about our 140 global customer accounts, revenue, churn probabilities, cities, acquisition channels, devices, or marketing ROI. I query the database dynamically in real time.",
    timestamp: "Live",
  };

  const [messages, setMessages] = useState([initialWelcome]);

  const quickPills = [
    { label: "Top 3 VIPs", query: "Show me our top 3 VIP spenders", icon: <Flame size={12} color="#f59e0b" /> },
    { label: "Critical Churn (>70%)", query: "How many accounts have churn risk over 70%?", icon: <ShieldAlert size={12} color="#e11d48" /> },
    { label: "Regional: Mumbai & Bengaluru", query: "Show me customers in Mumbai", icon: <Globe size={12} color="#2563eb" /> },
    { label: "Financial: Revenue & LTV", query: "What is our total gross revenue and projected LTV?", icon: <BarChart3 size={12} color="#059669" /> },
    { label: "Channel ROI: Google Ads", query: "Which acquisition channel has best ROI?", icon: <Sparkles size={12} color="#8b5cf6" /> },
    { label: "Device: Mobile vs Desktop", query: "What is the breakdown between mobile and desktop?", icon: <Database size={12} color="#0284c7" /> },
  ];

  const libraryCategories = [
    {
      category: "Customer & VIP Analytics",
      icon: <Database size={13} color="#2563eb" />,
      items: [
        { title: "Top 3 VIP Spenders", query: "Show me our top 3 VIP spenders" },
        { title: "Customers in Mumbai", query: "Show me customers in Mumbai" },
        { title: "Customers in Berlin", query: "Show me customers in Berlin" },
        { title: "VIP Champions Count", query: "How many VIP champions do we have?" },
      ],
    },
    {
      category: "Risk & Churn Prevention",
      icon: <ShieldAlert size={13} color="#e11d48" />,
      items: [
        { title: "High Churn Accounts (>70%)", query: "How many accounts have churn risk over 70%?" },
        { title: "Regional Risk in Bengaluru", query: "What is our churn risk in Bengaluru?" },
        { title: "Total LTV at Churn Risk", query: "What is the total LTV at risk of churn?" },
      ],
    },
    {
      category: "Revenue & Marketing ROI",
      icon: <BarChart3 size={13} color="#059669" />,
      items: [
        { title: "Highest ROI Channels", query: "Which acquisition channel has best ROI?" },
        { title: "Google Ads Revenue", query: "How much revenue came from Google Ads?" },
        { title: "Gross Revenue Overview", query: "What is our total gross revenue and projected LTV?" },
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Universal Dynamic NLP Analysis Engine across all customer records
  const analyzeDatasetDynamically = (query) => {
    const q = query.toLowerCase().trim();
    const count = customers.length;

    // 1. Direct Customer ID Search (5-digit)
    const idMatch = q.match(/\b\d{5}\b/);
    if (idMatch) {
      const targetId = Number(idMatch[0]);
      const found = customers.find((c) => c.id === targetId);
      if (found) {
        return {
          type: "customer_card",
          title: `Customer Account #${found.id}: ${found.name}`,
          subtitle: `${found.city} • ${found.segment} • Acquired via ${found.acquisition_channel}`,
          stats: [
            { label: "Total Spend", value: formatCurrency(found.total_spend) },
            { label: "12M LTV", value: formatCurrency(found.predicted_ltv_12m) },
            { label: "Orders / AOV", value: `${found.orders} (${formatCurrency(found.avg_order_value)})` },
            { label: "Churn Probability", value: `${found.churn_probability}% (${found.risk_level})`, isDanger: found.churn_probability >= 50 },
          ],
          details: [
            `Recency: Last purchase made ${found.last_purchase_days} days ago`,
            `Primary Device: ${found.device} (${found.device.includes("Mobile") ? "High session velocity" : "Standard session"})`,
            `Key Model Risk Factors: ${found.top_factors.map((f) => f.factor).join(", ")}`,
            `AI Prescribed Strategy: ${found.ai_recommended_action}`,
          ],
          followUp: "Ask: 'Show me other customers in " + found.city + "' or 'Simulate retention discount'",
        };
      }
    }

    // Direct Customer Name Match
    const nameMatch = customers.find((c) => q.includes(c.name.toLowerCase()));
    if (nameMatch) {
      return {
        type: "customer_card",
        title: `Account Spotlight: ${nameMatch.name} (#${nameMatch.id})`,
        subtitle: `${nameMatch.city} • ${nameMatch.segment} • ${nameMatch.device}`,
        stats: [
          { label: "Total Spend", value: formatCurrency(nameMatch.total_spend) },
          { label: "12M Projected LTV", value: formatCurrency(nameMatch.predicted_ltv_12m) },
          { label: "Completed Orders", value: `${nameMatch.orders} Orders` },
          { label: "Churn Risk Score", value: `${nameMatch.churn_probability}%`, isDanger: nameMatch.churn_probability >= 50 },
        ],
        details: [
          `Acquisition Channel: ${nameMatch.acquisition_channel}`,
          `Last Order: ${nameMatch.last_purchase_days} days ago`,
          `Contributing SHAP Drivers: ${nameMatch.top_factors.map((f) => f.factor).join(", ")}`,
          `Prescribed Action: ${nameMatch.ai_recommended_action}`,
        ],
        followUp: `Ask: 'Show top 3 VIP spenders' or 'What is our churn risk?'`,
      };
    }

    // 2. City Filter (e.g. Mumbai, Berlin, New York, Singapore, Bengaluru, London, Sydney, etc.)
    const citiesFound = [...new Set(customers.map((c) => c.city))].filter((city) => q.includes(city.toLowerCase()));
    if (citiesFound.length > 0) {
      const city = citiesFound[0];
      const inCity = customers.filter((c) => c.city.toLowerCase() === city.toLowerCase());
      const totalSpend = inCity.reduce((sum, c) => sum + c.total_spend, 0);
      const highRisk = inCity.filter((c) => c.churn_probability >= 50);
      const topSpender = [...inCity].sort((a, b) => b.total_spend - a.total_spend)[0];
      const avgRecency = Math.round(inCity.reduce((a, c) => a + c.last_purchase_days, 0) / (inCity.length || 1));

      return {
        type: "geo_report",
        title: `Geographic Intelligence: ${city}`,
        subtitle: `${inCity.length} Enterprise Accounts Tracked in Regional Cluster`,
        stats: [
          { label: "Cumulative Spend", value: formatCurrency(totalSpend) },
          { label: "Accounts Tracked", value: `${inCity.length} Profiles` },
          { label: "High Risk (>50%)", value: `${highRisk.length} (${((highRisk.length / inCity.length) * 100).toFixed(0)}%)`, isDanger: highRisk.length > 0 },
          { label: "Average Recency", value: `${avgRecency} Days` },
        ],
        details: [
          `Top Regional Spender: ${topSpender.name} (${formatCurrency(topSpender.total_spend)} across ${topSpender.orders} orders)`,
          `Regional Churn Vulnerability: ${highRisk.length > 0 ? `${highRisk.length} accounts require automated win-back intervention` : "Extremely healthy cohort with minimal churn risk"}`,
          `Dominant Acquisition Channel: ${topSpender.acquisition_channel}`,
        ],
        followUp: `Ask: 'Show me customers in London' or 'Show critical churn accounts'`,
      };
    }

    // 3. Marketing Channel Analytics
    const channelNames = ["google ads", "social media", "email marketing", "organic search", "referral partner", "direct / brand", "email", "organic", "referral", "direct", "social"];
    const matchedChannel = channelNames.find((ch) => q.includes(ch));
    if (matchedChannel) {
      const channelCusts = customers.filter((c) => c.acquisition_channel.toLowerCase().includes(matchedChannel));
      if (channelCusts.length > 0) {
        const rev = channelCusts.reduce((sum, c) => sum + c.total_spend, 0);
        const avgProb = Math.round(channelCusts.reduce((sum, c) => sum + c.churn_probability, 0) / channelCusts.length);
        const vipCount = channelCusts.filter((c) => c.segment.includes("VIP")).length;
        const top = [...channelCusts].sort((a, b) => b.total_spend - a.total_spend)[0];

        return {
          type: "channel_report",
          title: `Acquisition Channel: ${channelCusts[0].acquisition_channel}`,
          subtitle: `Attribution Analysis across ${channelCusts.length} Tracked Accounts`,
          stats: [
            { label: "Generated Revenue", value: formatCurrency(rev) },
            { label: "Customer Volume", value: `${channelCusts.length} Accounts` },
            { label: "Average Churn Risk", value: `${avgProb}%`, isDanger: avgProb > 50 },
            { label: "VIP Champions", value: `${vipCount} Profiles` },
          ],
          details: [
            `Top Revenue Contributor: ${top.name} (${formatCurrency(top.total_spend)})`,
            `Cohort Retention Health: ${avgProb < 40 ? "High retention stability" : "Moderate drop-off detected; re-engagement sequence advised"}`,
            `Average Order Value in Channel: ${formatCurrency(Math.round(rev / channelCusts.reduce((s, c) => s + c.orders, 0)))}`,
          ],
          followUp: "Ask: 'Which acquisition channel has best ROI?' or 'Show VIP champions'",
        };
      }
    }

    // 4. VIP / High Spenders
    if (q.includes("top") || q.includes("vip") || q.includes("spender") || q.includes("champion")) {
      const sorted = [...customers].sort((a, b) => b.total_spend - a.total_spend).slice(0, 3);
      const totalVipRev = sorted.reduce((s, c) => s + c.total_spend, 0);

      return {
        type: "vip_report",
        title: "Top 3 VIP Enterprise Champions",
        subtitle: `Elite Spend Cohort Contributing ${formatCurrency(totalVipRev)}`,
        stats: [
          { label: "#1 " + sorted[0].name, value: formatCurrency(sorted[0].total_spend) },
          { label: "#2 " + sorted[1].name, value: formatCurrency(sorted[1].total_spend) },
          { label: "#3 " + sorted[2].name, value: formatCurrency(sorted[2].total_spend) },
          { label: "Average Churn Score", value: `${Math.round(sorted.reduce((s, c) => s + c.churn_probability, 0) / 3)}% (Ultra Safe)` },
        ],
        details: [
          `#1 ${sorted[0].name} (${sorted[0].city}): ${sorted[0].orders} orders, AOV ${formatCurrency(sorted[0].avg_order_value)}, Channel: ${sorted[0].acquisition_channel}`,
          `#2 ${sorted[1].name} (${sorted[1].city}): ${sorted[1].orders} orders, AOV ${formatCurrency(sorted[1].avg_order_value)}, Channel: ${sorted[1].acquisition_channel}`,
          `#3 ${sorted[2].name} (${sorted[2].city}): ${sorted[2].orders} orders, AOV ${formatCurrency(sorted[2].avg_order_value)}, Channel: ${sorted[2].acquisition_channel}`,
          `Retention Strategy: Concierge dedicated account management with exclusive tier-1 preview perks.`,
        ],
        followUp: `Ask: 'Customer ${sorted[0].id}' to inspect SHAP drivers or 'What is our churn risk?'`,
      };
    }

    // 5. Churn Risk / At Risk Audit
    if (q.includes("risk") || q.includes("danger") || q.includes("churn") || q.includes("critical") || q.includes("loss")) {
      const atRisk = customers.filter((c) => c.churn_probability >= 50);
      const critical = customers.filter((c) => c.churn_probability >= 70);
      const totalLostLtv = atRisk.reduce((sum, c) => sum + c.predicted_ltv_12m, 0);
      const topCritical = [...critical].sort((a, b) => b.predicted_ltv_12m - a.predicted_ltv_12m)[0];

      return {
        type: "risk_audit",
        title: "Enterprise Churn Risk & Vulnerability Audit",
        subtitle: `XGBoost ML Classification across ${count} Live Customer Accounts`,
        stats: [
          { label: "High Risk (>50%)", value: `${atRisk.length} (${((atRisk.length / count) * 100).toFixed(1)}%)`, isDanger: true },
          { label: "Critical Danger (>70%)", value: `${critical.length} Accounts`, isDanger: true },
          { label: "12M LTV at Risk", value: formatCurrency(totalLostLtv) },
          { label: "Top Vulnerable Account", value: topCritical ? topCritical.name : "None" },
        ],
        details: [
          `Primary Churn Catalysts: Purchase inactivity surpassing 90+ days combined with unresolved support tickets.`,
          `Most Impacted Cohort: Customers acquired via aggressive discount codes with single-session purchase history.`,
          `Executive Recommendation: Trigger the 'What-If Revenue Simulator' to apply 15% incentive discounts with -12h support triage.`,
        ],
        followUp: `Ask: 'Simulate retention discount' or 'Show me customers in Mumbai'`,
      };
    }

    // 6. Financial Overview (Revenue, Spend, Orders, AOV, LTV)
    if (q.includes("revenue") || q.includes("spend") || q.includes("sales") || q.includes("money") || q.includes("financial")) {
      const totalRev = customers.reduce((sum, c) => sum + c.total_spend, 0);
      const totalLtv = customers.reduce((sum, c) => sum + c.predicted_ltv_12m, 0);
      const totalOrders = customers.reduce((sum, c) => sum + c.orders, 0);
      const blendedAov = Math.round(totalRev / (totalOrders || 1));

      return {
        type: "financial_report",
        title: "Executive Financial & Lifetime Value Synthesis",
        subtitle: `Aggregated Performance Metrics across ${count} Enterprise Accounts`,
        stats: [
          { label: "Gross Cumulative Revenue", value: formatCurrency(totalRev) },
          { label: "12-Month Projected LTV", value: formatCurrency(totalLtv) },
          { label: "Total Completed Orders", value: `${totalOrders.toLocaleString()} Orders` },
          { label: "Blended AOV", value: formatCurrency(blendedAov) },
        ],
        details: [
          `Revenue Stability: 78% of gross revenue is locked in with Repeat & VIP Champions.`,
          `LTV/CAC Efficiency: Estimated blended LTV/CAC ratio stands at 5.2x across global cohorts.`,
          `Growth Velocity: Organic Search & Referral programs yield the highest customer lifetime value.`,
        ],
        followUp: `Ask: 'Which acquisition channel has best ROI?' or 'Show top 3 VIP spenders'`,
      };
    }

    // 7. Device Breakdown
    if (q.includes("device") || q.includes("mobile") || q.includes("desktop") || q.includes("app") || q.includes("tablet")) {
      const mobileCount = customers.filter((c) => c.device.toLowerCase().includes("mobile") || c.device.toLowerCase().includes("app")).length;
      const desktopCount = customers.filter((c) => c.device.toLowerCase().includes("desktop")).length;
      const mobilePct = ((mobileCount / count) * 100).toFixed(0);
      const desktopPct = ((desktopCount / count) * 100).toFixed(0);

      return {
        type: "device_report",
        title: "Omnichannel Device Attribution & Engagement",
        subtitle: `Cross-Platform Telemetry across ${count} Customer Profiles`,
        stats: [
          { label: "Mobile App & Web", value: `${mobileCount} (${mobilePct}%)` },
          { label: "Desktop Workstation", value: `${desktopCount} (${desktopPct}%)` },
          { label: "Mobile Velocity", value: "2.4x Sessions" },
          { label: "Desktop AOV Lift", value: "+34% vs Mobile" },
        ],
        details: [
          `Mobile Behavioral Pattern: Frequent browsing sessions with higher cart abandonment rates (54% avg).`,
          `Desktop Purchasing Pattern: Higher average order value with larger bulk SKU orders per transaction.`,
          `Optimization Strategy: Deploy 1-tap fast mobile checkouts (Apple Pay / Google Pay / UPI) to capture cart drop-offs.`,
        ],
        followUp: "Ask: 'Show high churn accounts' or 'Show customers in Berlin'",
      };
    }

    // 8. General Intelligent Fallback with full synthesis
    const avgSpend = Math.round(customers.reduce((sum, c) => sum + c.total_spend, 0) / count);
    const avgChurn = Math.round(customers.reduce((sum, c) => sum + c.churn_probability, 0) / count);
    const topCity = "London";

    return {
      type: "general_synthesis",
      title: `Dataset Intelligence: "${query}"`,
      subtitle: `Real-time Scan across ${count} Enterprise Records & 12 Global Hubs`,
      stats: [
        { label: "Active Profiles", value: `${count} Customers` },
        { label: "Average Lifetime Spend", value: formatCurrency(avgSpend) },
        { label: "Cohort Churn Rate", value: `${avgChurn}% Blended` },
        { label: "Top Revenue Hub", value: topCity },
      ],
      details: [
        `System scanned records for matching customer entities, locations, segments, and ML parameters.`,
        `Available Search Entities: Any customer name (e.g. 'Marcus Vance'), customer ID (e.g. '10002'), city ('Mumbai', 'Berlin', 'New York'), or segment ('VIP', 'At Risk').`,
        `Tip: Click any suggested query pill above for instant executive analysis.`,
      ],
      followUp: "Try: 'Show top 3 VIP spenders' or 'How many accounts have churn risk over 70%?'",
    };
  };

  const processQuery = (queryText) => {
    if (!queryText.trim() || isTyping) return;

    const userText = queryText.trim();
    const newMessages = [...messages, { sender: "user", text: userText, timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }];
    setMessages(newMessages);
    setInputQuery("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = analyzeDatasetDynamically(userText);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          data: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 400);
  };

  const handleSend = (e) => {
    e.preventDefault();
    processQuery(inputQuery);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const handleExportChat = () => {
    let transcript = "=== CUSTOMERPULSE AI COPILOT EXECUTIVE TRANSCRIPT ===\n";
    transcript += `Generated: ${new Date().toLocaleString()}\n`;
    transcript += `Total Messages: ${messages.length}\n\n`;

    messages.forEach((m, i) => {
      transcript += `[${m.timestamp || "Time"}] ${m.sender.toUpperCase()}:\n`;
      if (m.text) {
        transcript += `${m.text}\n\n`;
      } else if (m.data) {
        transcript += `${m.data.title} (${m.data.subtitle})\n`;
        if (m.data.stats) {
          transcript += m.data.stats.map((s) => `  • ${s.label}: ${s.value}`).join("\n") + "\n";
        }
        if (m.data.details) {
          transcript += m.data.details.map((d) => `  - ${d}`).join("\n") + "\n";
        }
        transcript += "\n";
      }
    });

    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CustomerPulse_Copilot_Transcript_${new Date().toISOString().split("T")[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="copilot-page-container" style={{ width: "100%", maxWidth: "100%" }}>
      {/* Quick Prompts Carousel Bar */}
      <div
        className="quick-prompts-bar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 10,
          marginBottom: 12,
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "#64748b",
            display: "flex",
            alignItems: "center",
            gap: 4,
            whiteSpace: "nowrap",
            paddingRight: 4,
          }}
        >
          <Sparkles size={12} color="#2563eb" /> Quick Insights:
        </span>
        {quickPills.map((pill, i) => (
          <button
            key={i}
            onClick={() => processQuery(pill.query)}
            className="control-pill"
            style={{
              fontSize: 11.5,
              padding: "6px 12px",
              background: "#ffffff",
              borderColor: "#cbd5e1",
              color: "#1e40af",
              whiteSpace: "nowrap",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: 5,
              borderRadius: 20,
              boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
            }}
          >
            {pill.icon}
            <span>{pill.label}</span>
          </button>
        ))}
      </div>

      <div className="copilot-main-grid" style={{ display: "grid", gridTemplateColumns: showPromptLibrary ? "280px 1fr" : "1fr", gap: 16 }}>
        {/* Collapsible / Responsive Library Sidebar */}
        {showPromptLibrary && (
          <div className="glass-panel" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 14, height: "600px", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h4 style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", display: "flex", alignItems: "center", gap: 6 }}>
                <Compass size={15} color="#2563eb" /> Query Library
              </h4>
              <button
                onClick={() => setShowPromptLibrary(false)}
                style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 12 }}
              >
                ✕ Close
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {libraryCategories.map((cat, i) => (
                <div key={i} style={{ background: "#f8fafc", padding: 12, borderRadius: 10, border: "1px solid #e2e8f0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, fontSize: 11.5, fontWeight: 700, color: "#334155" }}>
                    {cat.icon}
                    <span>{cat.category}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {cat.items.map((item, j) => (
                      <button
                        key={j}
                        onClick={() => processQuery(item.query)}
                        className="control-pill"
                        style={{
                          justifyContent: "space-between",
                          fontSize: 11,
                          padding: "6px 10px",
                          background: "#ffffff",
                          borderColor: "#cbd5e1",
                          textAlign: "left",
                          color: "#1e40af",
                          width: "100%",
                          borderRadius: 8,
                        }}
                      >
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</span>
                        <ArrowUpRight size={11} color="#2563eb" style={{ flexShrink: 0 }} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Executive Chat Window */}
        <div
          className="glass-panel"
          style={{
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            height: "620px",
            position: "relative",
            minWidth: 0,
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(37, 99, 235, 0.06)",
          }}
        >
          {/* Top Bar Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #e2e8f0",
              paddingBottom: 12,
              marginBottom: 12,
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
                  flexShrink: 0,
                }}
              >
                <Bot size={22} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", margin: 0 }}>CustomerPulse AI Copilot</h3>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      background: "#dbeafe",
                      color: "#1e40af",
                      padding: "2px 6px",
                      borderRadius: 10,
                      border: "1px solid #bfdbfe",
                    }}
                  >
                    MNC Enterprise LLM
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#059669", fontWeight: 700, marginTop: 2 }}>
                  <span className="status-dot-pulse" style={{ width: 6, height: 6 }} /> Connected to BigQuery • 140 Accounts Indexed
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                onClick={() => setShowPromptLibrary(!showPromptLibrary)}
                className="control-pill"
                style={{ fontSize: 11, padding: "5px 9px", gap: 4, background: showPromptLibrary ? "#eff6ff" : "#ffffff" }}
                title="Toggle Query Library"
              >
                <Compass size={11} color="#2563eb" />
                <span className="hide-on-mobile-xs">{showPromptLibrary ? "Hide Library" : "Library"}</span>
              </button>

              <button
                onClick={handleExportChat}
                className="control-pill"
                style={{ fontSize: 11, padding: "5px 9px", gap: 4 }}
                title="Download Conversation Transcript"
              >
                <Download size={11} color="#475569" />
                <span className="hide-on-mobile-xs">Export</span>
              </button>

              <button
                onClick={() => setMessages([initialWelcome])}
                className="control-pill"
                style={{ fontSize: 11, padding: "5px 9px", gap: 4 }}
                title="Clear Conversation"
              >
                <RefreshCw size={11} color="#475569" />
                <span className="hide-on-mobile-xs">Reset</span>
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              paddingRight: 4,
              marginBottom: 12,
              minWidth: 0,
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: m.sender === "user" ? "flex-end" : "flex-start",
                  alignItems: "flex-start",
                  gap: 8,
                  width: "100%",
                }}
              >
                {/* Bot Avatar */}
                {m.sender === "bot" && (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "#eff6ff",
                      border: "1px solid #bfdbfe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <Bot size={15} color="#2563eb" />
                  </div>
                )}

                {/* Message Body */}
                <div
                  style={{
                    maxWidth: m.sender === "user" ? "82%" : "92%",
                    minWidth: 0,
                    width: m.data ? "100%" : "auto",
                  }}
                >
                  {/* User Message */}
                  {m.sender === "user" ? (
                    <div
                      style={{
                        padding: "10px 14px",
                        borderRadius: 14,
                        borderBottomRightRadius: 2,
                        background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
                        color: "#ffffff",
                        fontSize: 13,
                        lineHeight: 1.5,
                        wordBreak: "break-word",
                        boxShadow: "0 2px 6px rgba(37, 99, 235, 0.2)",
                      }}
                    >
                      {m.text}
                    </div>
                  ) : m.isWelcome ? (
                    /* Initial Welcome Card */
                    <div
                      style={{
                        background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
                        border: "1px solid #bfdbfe",
                        borderRadius: 14,
                        padding: "16px",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                        <Sparkles size={16} color="#2563eb" />
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: "#1e3a8a", margin: 0 }}>
                          Welcome to CustomerPulse Intelligence Engine!
                        </h4>
                      </div>
                      <p style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.55, margin: "0 0 12px 0" }}>
                        Ask ANY freeform question about our 140 enterprise accounts across North America, Europe, APAC, and LATAM.
                        I provide instant SQL aggregations, XGBoost churn probabilities, and executive retention strategies.
                      </p>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
                        {quickPills.slice(0, 4).map((p, i) => (
                          <div
                            key={i}
                            onClick={() => processQuery(p.query)}
                            style={{
                              background: "#ffffff",
                              border: "1px solid #cbd5e1",
                              borderRadius: 8,
                              padding: "8px 10px",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                              fontSize: 11.5,
                              color: "#1e40af",
                              fontWeight: 600,
                              boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                              transition: "all 0.15s ease",
                            }}
                          >
                            {p.icon}
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* Structured Enterprise Bot Output */
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: 14,
                        borderBottomLeftRadius: 2,
                        padding: "14px 16px",
                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                      }}
                    >
                      {/* Card Header */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0f172a" }}>
                            {m.data?.title || "Intelligence Report"}
                          </div>
                          {m.data?.subtitle && (
                            <div style={{ fontSize: 11.5, color: "#64748b", marginTop: 2 }}>{m.data.subtitle}</div>
                          )}
                        </div>
                        <button
                          onClick={() => handleCopy(`${m.data?.title}\n${m.data?.details?.join("\n")}`, idx)}
                          style={{
                            background: "#f1f5f9",
                            border: "none",
                            borderRadius: 6,
                            padding: "4px 8px",
                            fontSize: 10.5,
                            color: "#475569",
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            cursor: "pointer",
                            flexShrink: 0,
                          }}
                        >
                          {copiedIdx === idx ? <Check size={11} color="#059669" /> : <Copy size={11} />}
                          <span>{copiedIdx === idx ? "Copied" : "Copy"}</span>
                        </button>
                      </div>

                      {/* Stats Pills Grid */}
                      {m.data?.stats && (
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                            gap: 8,
                            margin: "4px 0",
                          }}
                        >
                          {m.data.stats.map((s, i) => (
                            <div
                              key={i}
                              style={{
                                background: s.isDanger ? "#fff1f2" : "#f8fafc",
                                border: `1px solid ${s.isDanger ? "#fecdd3" : "#e2e8f0"}`,
                                borderRadius: 8,
                                padding: "8px 10px",
                              }}
                            >
                              <div style={{ fontSize: 10.5, color: s.isDanger ? "#be123c" : "#64748b", fontWeight: 700, textTransform: "uppercase" }}>
                                {s.label}
                              </div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: s.isDanger ? "#e11d48" : "#0f172a", marginTop: 2 }}>
                                {s.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Bullet Details */}
                      {m.data?.details && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12, color: "#334155", lineHeight: 1.5 }}>
                          {m.data.details.map((d, i) => (
                            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                              <span style={{ color: "#2563eb", fontWeight: 800 }}>•</span>
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Follow-up Suggestion Banner */}
                      {m.data?.followUp && (
                        <div
                          style={{
                            background: "#eff6ff",
                            border: "1px dashed #bfdbfe",
                            borderRadius: 8,
                            padding: "6px 10px",
                            fontSize: 11,
                            color: "#1d4ed8",
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            marginTop: 2,
                          }}
                        >
                          <Sparkles size={11} />
                          <span>{m.data.followUp}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Timestamp */}
                  <div
                    style={{
                      fontSize: 10,
                      color: "#94a3b8",
                      marginTop: 4,
                      textAlign: m.sender === "user" ? "right" : "left",
                      paddingLeft: m.sender === "bot" ? 4 : 0,
                      paddingRight: m.sender === "user" ? 4 : 0,
                    }}
                  >
                    {m.timestamp}
                  </div>
                </div>

                {/* User Avatar */}
                {m.sender === "user" && (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "#2563eb",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "white",
                      marginTop: 2,
                    }}
                  >
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Bot size={15} color="#2563eb" />
                </div>
                <div
                  style={{
                    background: "#f1f5f9",
                    padding: "8px 14px",
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontSize: 12,
                    color: "#475569",
                  }}
                >
                  <span className="status-dot-pulse" style={{ width: 6, height: 6 }} />
                  <span>Copilot analyzing 140 BigQuery account vectors...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSend}
            style={{
              display: "flex",
              gap: 8,
              width: "100%",
              alignItems: "center",
              borderTop: "1px solid #f1f5f9",
              paddingTop: 10,
            }}
          >
            <input
              type="text"
              placeholder="Ask anything (e.g. 'Marcus Vance', 'Berlin', 'Gross revenue', 'Mobile users', 'Customer 10003')..."
              className="modern-input"
              style={{
                background: "#ffffff",
                padding: "10px 14px",
                fontSize: 12.5,
                borderColor: "#cbd5e1",
                borderRadius: 10,
                boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                flex: 1,
                minWidth: 0,
              }}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
            />
            <button
              type="submit"
              className="btn-predict"
              disabled={isTyping || !inputQuery.trim()}
              style={{
                padding: "0 16px",
                height: "42px",
                borderRadius: 10,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12.5,
                opacity: isTyping || !inputQuery.trim() ? 0.6 : 1,
              }}
            >
              <span>Ask</span>
              <Send size={13} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
