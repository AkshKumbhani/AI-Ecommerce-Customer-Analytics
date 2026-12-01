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
  Compass,
  Code2,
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
    timestamp: "Live",
  };

  const [messages, setMessages] = useState([initialWelcome]);

  const quickPills = [
    { label: "Top 5 VIPs", query: "Show me top 5 VIP spenders", icon: <Flame size={12} color="#f59e0b" /> },
    { label: "Critical Churn (>=70%)", query: "How many accounts have churn risk over 70%?", icon: <ShieldAlert size={12} color="#e11d48" /> },
    { label: "Mumbai Risk Audit", query: "Show me high risk customers in Mumbai", icon: <Globe size={12} color="#2563eb" /> },
    { label: "Bengaluru vs London", query: "Compare Bengaluru vs London revenue", icon: <BarChart3 size={12} color="#059669" /> },
    { label: "Channel ROI Breakdown", query: "Compare all acquisition channels", icon: <Sparkles size={12} color="#8b5cf6" /> },
    { label: "Device Retention", query: "What is the breakdown between mobile and desktop?", icon: <Database size={12} color="#0284c7" /> },
  ];

  const libraryCategories = [
    {
      category: "India & Global Hubs",
      icon: <Globe size={13} color="#2563eb" />,
      items: [
        { title: "Customers in Mumbai", query: "Show me customers in Mumbai" },
        { title: "Customers in Bengaluru", query: "Show me customers in Bengaluru" },
        { title: "Customers in London", query: "Show me customers in London" },
        { title: "Compare Mumbai vs San Francisco", query: "Compare Mumbai vs San Francisco" },
      ],
    },
    {
      category: "Risk & Churn Diagnostics",
      icon: <ShieldAlert size={13} color="#e11d48" />,
      items: [
        { title: "High Churn Accounts (>=70%)", query: "How many accounts have churn risk over 70%?" },
        { title: "High Risk in Delhi", query: "Show me high risk customers in Delhi" },
        { title: "Inspect ID #10015", query: "Inspect customer 10015" },
      ],
    },
    {
      category: "Financials & Channels",
      icon: <BarChart3 size={13} color="#059669" />,
      items: [
        { title: "Top 5 VIP Spenders", query: "Show me top 5 VIP spenders" },
        { title: "Compare Acquisition Channels", query: "Compare all acquisition channels" },
        { title: "Gross Revenue & LTV", query: "What is total gross revenue and 12M LTV?" },
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Real SQL-style Dynamic Analytical Query Engine across all 3,000 customer rows
  const analyzeDatasetDynamically = (query) => {
    const q = query.toLowerCase().trim();
    const count = customers.length;

    // 1. Direct 5-digit Customer ID lookup
    const idMatch = q.match(/\b1\d{4}\b/);
    if (idMatch) {
      const targetId = Number(idMatch[0]);
      const found = customers.find((c) => c.id === targetId);
      if (found) {
        return {
          title: `Account #${found.id}: ${found.name}`,
          subtitle: `${found.city}, ${found.country} • ${found.segment} • ${found.acquisition_channel}`,
          sql: `SELECT * FROM v_scored_customers WHERE customer_id = ${found.id};`,
          stats: [
            { label: "Total Spend", value: formatCurrency(found.total_spend) },
            { label: "12M Forecast LTV", value: formatCurrency(found.predicted_ltv_12m) },
            { label: "Orders / AOV", value: `${found.orders} (${formatCurrency(found.avg_order_value)})` },
            { label: "Churn Risk", value: `${found.churn_probability}% (${found.risk_level})`, isDanger: found.churn_probability >= 50 },
          ],
          details: [
            `Last Purchase: ${found.last_purchase_days} days ago | Support Tickets: ${found.support_tickets} | NPS: ${found.nps_score}/10`,
            `Top ML Factors: ${found.top_factors.map((f) => `${f.factor} (${f.impact})`).join(" | ")}`,
            `Prescribed Strategy: ${found.ai_recommended_action}`,
          ],
          followUp: `Try: "Show me customers in ${found.city}" or "Compare all acquisition channels"`,
        };
      }
    }

    // 2. City Comparison ("Compare X vs Y")
    const uniqueCities = [...new Set(customers.map((c) => c.city))];
    const matchedCities = uniqueCities.filter((city) => q.includes(city.toLowerCase()));
    if (matchedCities.length >= 2 || (q.includes("compare") && matchedCities.length === 2)) {
      const [c1, c2] = matchedCities;
      const d1 = customers.filter((c) => c.city === c1);
      const d2 = customers.filter((c) => c.city === c2);
      const rev1 = d1.reduce((s, c) => s + c.total_spend, 0);
      const rev2 = d2.reduce((s, c) => s + c.total_spend, 0);
      const risk1 = ((d1.filter((c) => c.churn_probability >= 50).length / Math.max(1, d1.length)) * 100).toFixed(1);
      const risk2 = ((d2.filter((c) => c.churn_probability >= 50).length / Math.max(1, d2.length)) * 100).toFixed(1);

      return {
        title: `Regional Comparison: ${c1} vs ${c2}`,
        subtitle: `Cross-hub spend & retention benchmark (${d1.length} vs ${d2.length} accounts)`,
        sql: `SELECT city, COUNT(*), SUM(total_spend), AVG(churn_probability) FROM v_scored_customers WHERE city IN ('${c1}', '${c2}') GROUP BY city;`,
        stats: [
          { label: `${c1} Revenue`, value: formatCurrency(rev1) },
          { label: `${c2} Revenue`, value: formatCurrency(rev2) },
          { label: `${c1} Churn Rate`, value: `${risk1}%`, isDanger: Number(risk1) > 25 },
          { label: `${c2} Churn Rate`, value: `${risk2}%`, isDanger: Number(risk2) > 25 },
        ],
        details: [
          `${c1} AOV: ${formatCurrency(rev1 / Math.max(1, d1.reduce((s, c) => s + c.orders, 0)))} | ${c2} AOV: ${formatCurrency(rev2 / Math.max(1, d2.reduce((s, c) => s + c.orders, 0)))}`,
          `Revenue Leader: ${rev1 >= rev2 ? c1 : c2} leads by ${formatCurrency(Math.abs(rev1 - rev2))}`,
        ],
        followUp: `Ask: "Show me high risk customers in ${c1}"`,
      };
    }

    // 3. Single City Filter (with optional "high risk" compound predicate!)
    if (matchedCities.length === 1) {
      const city = matchedCities[0];
      const wantsRisk = q.includes("risk") || q.includes("churn") || q.includes("danger");
      const inCity = customers.filter((c) => c.city === city);
      const filtered = wantsRisk ? inCity.filter((c) => c.churn_probability >= 50) : inCity;
      const totalSpend = filtered.reduce((sum, c) => sum + c.total_spend, 0);
      const highRiskCount = inCity.filter((c) => c.churn_probability >= 50).length;
      const topAccounts = [...filtered].sort((a, b) => b.total_spend - a.total_spend).slice(0, 3);

      return {
        title: wantsRisk ? `High-Risk Cohort in ${city}` : `Hub Intelligence: ${city}`,
        subtitle: `${filtered.length.toLocaleString()} matching accounts (${inCity.length.toLocaleString()} total in ${city})`,
        sql: wantsRisk
          ? `SELECT * FROM v_scored_customers WHERE city = '${city}' AND churn_probability >= 50 ORDER BY total_spend DESC;`
          : `SELECT COUNT(*), SUM(total_spend), AVG(last_purchase_days) FROM v_scored_customers WHERE city = '${city}';`,
        stats: [
          { label: "Matched Spend", value: formatCurrency(totalSpend) },
          { label: "Accounts", value: `${filtered.length.toLocaleString()}` },
          { label: "City Risk Share", value: `${((highRiskCount / Math.max(1, inCity.length)) * 100).toFixed(1)}%`, isDanger: highRiskCount > 0 },
          { label: "Avg Recency", value: `${Math.round(filtered.reduce((a, c) => a + c.last_purchase_days, 0) / Math.max(1, filtered.length))}d` },
        ],
        tableRows: topAccounts.map((c) => ({
          id: `#${c.id}`,
          name: c.name,
          spend: formatCurrency(c.total_spend),
          risk: `${c.churn_probability}%`,
        })),
        details: [
          `Top ${wantsRisk ? "At-Risk Value" : "Spender"}: ${topAccounts[0]?.name || "N/A"} (${formatCurrency(topAccounts[0]?.total_spend || 0)})`,
        ],
        followUp: `Ask: "Inspect customer ${topAccounts[0]?.id || 10001}"`,
      };
    }

    // 4. Compare All Acquisition Channels
    if (q.includes("channel") || q.includes("roi") || q.includes("google") || q.includes("organic") || q.includes("social") || q.includes("email") || q.includes("referral")) {
      const grouped = {};
      customers.forEach((c) => {
        if (!grouped[c.acquisition_channel]) grouped[c.acquisition_channel] = { rev: 0, count: 0, risk: 0 };
        grouped[c.acquisition_channel].rev += c.total_spend;
        grouped[c.acquisition_channel].count += 1;
        grouped[c.acquisition_channel].risk += c.churn_probability >= 50 ? 1 : 0;
      });
      const ranked = Object.entries(grouped)
        .map(([name, g]) => ({
          name,
          rev: g.rev,
          count: g.count,
          riskPct: ((g.risk / g.count) * 100).toFixed(1),
        }))
        .sort((a, b) => b.rev - a.rev);

      return {
        title: "Acquisition Channel Attribution Matrix",
        subtitle: `Aggregated across ${count.toLocaleString()} accounts`,
        sql: `SELECT acquisition_channel, COUNT(*), SUM(total_spend), AVG(churn_probability) FROM v_scored_customers GROUP BY 1 ORDER BY 3 DESC;`,
        stats: ranked.slice(0, 4).map((r) => ({
          label: r.name,
          value: formatCurrency(r.rev),
        })),
        details: ranked.map((r) => `${r.name}: ${r.count.toLocaleString()} accounts • ${formatCurrency(r.rev)} revenue • ${r.riskPct}% churn risk`),
        followUp: `Ask: "Show me top 5 VIP spenders" or "Compare Bengaluru vs London"`,
      };
    }

    // 5. VIP / Top Spenders
    if (q.includes("vip") || q.includes("top") || q.includes("spender") || q.includes("champion")) {
      const top5 = [...customers].sort((a, b) => b.total_spend - a.total_spend).slice(0, 5);
      return {
        title: "Top 5 Highest-Value Customer Accounts",
        subtitle: `Ranked across ${count.toLocaleString()} active India & Global profiles`,
        sql: `SELECT customer_id, name, city, total_spend, churn_probability FROM v_scored_customers ORDER BY total_spend DESC LIMIT 5;`,
        stats: [
          { label: `#1 ${top5[0].name}`, value: formatCurrency(top5[0].total_spend) },
          { label: `#2 ${top5[1].name}`, value: formatCurrency(top5[1].total_spend) },
          { label: `#3 ${top5[2].name}`, value: formatCurrency(top5[2].total_spend) },
          { label: "Top-5 Avg Churn", value: `${Math.round(top5.reduce((s, c) => s + c.churn_probability, 0) / 5)}%` },
        ],
        tableRows: top5.map((c) => ({
          id: `#${c.id}`,
          name: `${c.name} (${c.city})`,
          spend: formatCurrency(c.total_spend),
          risk: `${c.churn_probability}%`,
        })),
        details: [
          `VIP Concentration: Top 5 accounts contribute ${formatCurrency(top5.reduce((s, c) => s + c.total_spend, 0))} in historical spend.`,
        ],
        followUp: `Ask: "Inspect customer ${top5[0].id}"`,
      };
    }

    // 6. Churn Risk Audit
    if (q.includes("risk") || q.includes("danger") || q.includes("churn") || q.includes("critical")) {
      const atRisk = customers.filter((c) => c.churn_probability >= 50);
      const critical = customers.filter((c) => c.churn_probability >= 70);
      const ltvAtRisk = atRisk.reduce((sum, c) => sum + c.predicted_ltv_12m, 0);
      const topVuln = [...critical].sort((a, b) => b.predicted_ltv_12m - a.predicted_ltv_12m).slice(0, 3);

      return {
        title: "Portfolio Churn Risk & LTV Exposure Audit",
        subtitle: `Evaluated across ${count.toLocaleString()} customers via Python ML Champion`,
        sql: `SELECT COUNT(*), SUM(predicted_ltv_12m) FROM v_scored_customers WHERE churn_probability >= 50;`,
        stats: [
          { label: "High Risk (>=50%)", value: `${atRisk.length.toLocaleString()} (${((atRisk.length / count) * 100).toFixed(1)}%)`, isDanger: true },
          { label: "Critical (>=70%)", value: `${critical.length.toLocaleString()}`, isDanger: true },
          { label: "12M LTV Exposed", value: formatCurrency(ltvAtRisk) },
          { label: "Avg Tickets (Risk)", value: `${(atRisk.reduce((s, c) => s + c.support_tickets, 0) / Math.max(1, atRisk.length)).toFixed(2)}` },
        ],
        tableRows: topVuln.map((c) => ({
          id: `#${c.id}`,
          name: `${c.name} (${c.city})`,
          spend: formatCurrency(c.predicted_ltv_12m),
          risk: `${c.churn_probability}%`,
        })),
        details: [
          "Primary Drivers: Last purchase recency > 90 days combined with unresolved support friction tickets.",
        ],
        followUp: `Ask: "Show me high risk customers in Mumbai"`,
      };
    }

    // 7. Device breakdown
    if (q.includes("device") || q.includes("mobile") || q.includes("desktop") || q.includes("tablet")) {
      const devices = ["Mobile", "Desktop", "Tablet"];
      const breakdown = devices.map((d) => {
        const sub = customers.filter((c) => c.device === d);
        return {
          name: d,
          count: sub.length,
          rev: sub.reduce((s, c) => s + c.total_spend, 0),
          risk: ((sub.filter((c) => c.churn_probability >= 50).length / Math.max(1, sub.length)) * 100).toFixed(1),
        };
      });

      return {
        title: "Device Telemetry & Spend Breakdown",
        subtitle: `Cross-platform distribution across ${count.toLocaleString()} customers`,
        sql: `SELECT device, COUNT(*), SUM(total_spend), AVG(churn_probability) FROM v_scored_customers GROUP BY device;`,
        stats: breakdown.map((b) => ({
          label: `${b.name} (${((b.count / count) * 100).toFixed(0)}%)`,
          value: formatCurrency(b.rev),
        })),
        details: breakdown.map((b) => `${b.name}: ${b.count.toLocaleString()} customers • ${b.risk}% at-risk share`),
        followUp: `Ask: "Compare all acquisition channels"`,
      };
    }

    // 8. Macro Summary fallback
    const totalRev = customers.reduce((s, c) => s + c.total_spend, 0);
    const totalLtv = customers.reduce((s, c) => s + c.predicted_ltv_12m, 0);
    const avgOrders = (customers.reduce((s, c) => s + c.orders, 0) / count).toFixed(1);

    return {
      title: `Dataset Query Summary: "${query}"`,
      subtitle: `Scanned ${count.toLocaleString()} India & Global customer records`,
      sql: `SELECT COUNT(*), SUM(total_spend), SUM(predicted_ltv_12m), AVG(orders) FROM v_scored_customers;`,
      stats: [
        { label: "Total Accounts", value: count.toLocaleString() },
        { label: "Gross Revenue", value: formatCurrency(totalRev) },
        { label: "12M Forecast LTV", value: formatCurrency(totalLtv) },
        { label: "Avg Orders / User", value: avgOrders },
      ],
      details: [
        "Supported natural queries: any city ('Mumbai', 'Bengaluru', 'London', 'Berlin'), comparisons ('Compare Mumbai vs London'), customer IDs ('10015'), 'churn risk', 'VIP', 'channels', or 'devices'.",
      ],
      followUp: `Try: "Show me high risk customers in Bengaluru"`,
    };
  };

  const processQuery = (queryText) => {
    if (!queryText.trim() || isTyping) return;
    const userText = queryText.trim();
    const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { sender: "user", text: userText, timestamp: ts }]);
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
    }, 300);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const handleExportChat = () => {
    let transcript = "=== CUSTOMERPULSE SQL & DATA COPILOT TRANSCRIPT ===\n";
    messages.forEach((m) => {
      if (m.text) transcript += `[${m.timestamp}] USER: ${m.text}\n\n`;
      else if (m.data) {
        transcript += `[${m.timestamp}] COPILOT: ${m.data.title}\nSQL: ${m.data.sql}\n`;
        transcript += (m.data.details || []).map((d) => ` - ${d}`).join("\n") + "\n\n";
      }
    });
    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Copilot_Transcript_${new Date().toISOString().split("T")[0]}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="copilot-page-container" style={{ width: "100%", maxWidth: "100%" }}>
      {/* Quick Prompts Bar */}
      <div
        className="quick-prompts-bar"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          overflowX: "auto",
          paddingBottom: 10,
          marginBottom: 12,
          scrollbarWidth: "none",
        }}
      >
        <span style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", color: "#64748b", display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}>
          <Sparkles size={12} color="#2563eb" /> Quick Queries:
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
              borderRadius: 20,
            }}
          >
            {pill.icon}
            <span>{pill.label}</span>
          </button>
        ))}
      </div>

      <div className="copilot-main-grid" style={{ display: "grid", gridTemplateColumns: showPromptLibrary ? "280px 1fr" : "1fr", gap: 16 }}>
        {showPromptLibrary && (
          <div className="glass-panel" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 14, height: "600px", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h4 style={{ fontSize: 14, fontWeight: 800, color: "#0f172a", display: "flex", alignItems: "center", gap: 6 }}>
                <Compass size={15} color="#2563eb" /> Query Library
              </h4>
              <button onClick={() => setShowPromptLibrary(false)} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 12 }}>
                ✕ Close
              </button>
            </div>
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
                      style={{ justifyContent: "space-between", fontSize: 11, padding: "6px 10px", background: "#ffffff", color: "#1e40af", width: "100%", borderRadius: 8 }}
                    >
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</span>
                      <ArrowUpRight size={11} color="#2563eb" style={{ flexShrink: 0 }} />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div
          className="glass-panel"
          style={{
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            height: "620px",
            minWidth: 0,
            overflow: "hidden",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: 12, marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", flexShrink: 0 }}>
                <Bot size={22} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", margin: 0 }}>SQL & Analytics Copilot</h3>
                  <span style={{ fontSize: 10, fontWeight: 700, background: "#dbeafe", color: "#1e40af", padding: "2px 6px", borderRadius: 10 }}>
                    {customers.length.toLocaleString()} Indexed Rows
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#059669", fontWeight: 700, marginTop: 2 }}>
                  <span className="status-dot-pulse" style={{ width: 6, height: 6 }} /> Real-Time Aggregation + Equivalent SQL Output
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button onClick={() => setShowPromptLibrary(!showPromptLibrary)} className="control-pill" style={{ fontSize: 11, padding: "5px 9px" }}>
                <Compass size={11} color="#2563eb" /> <span className="hide-on-mobile-xs">{showPromptLibrary ? "Hide" : "Library"}</span>
              </button>
              <button onClick={handleExportChat} className="control-pill" style={{ fontSize: 11, padding: "5px 9px" }}>
                <Download size={11} color="#475569" /> <span className="hide-on-mobile-xs">Export</span>
              </button>
              <button onClick={() => setMessages([initialWelcome])} className="control-pill" style={{ fontSize: 11, padding: "5px 9px" }}>
                <RefreshCw size={11} color="#475569" /> <span className="hide-on-mobile-xs">Reset</span>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14, paddingRight: 4, marginBottom: 12, minWidth: 0 }}>
            {messages.map((m, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: m.sender === "user" ? "flex-end" : "flex-start", alignItems: "flex-start", gap: 8, width: "100%" }}>
                {m.sender === "bot" && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    <Bot size={15} color="#2563eb" />
                  </div>
                )}

                <div style={{ maxWidth: m.sender === "user" ? "82%" : "92%", minWidth: 0, width: m.data ? "100%" : "auto" }}>
                  {m.sender === "user" ? (
                    <div style={{ padding: "10px 14px", borderRadius: 14, borderBottomRightRadius: 2, background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)", color: "#ffffff", fontSize: 13, lineHeight: 1.5, wordBreak: "break-word" }}>
                      {m.text}
                    </div>
                  ) : m.isWelcome ? (
                    <div style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)", border: "1px solid #bfdbfe", borderRadius: 14, padding: "16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                        <Sparkles size={16} color="#2563eb" />
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: "#1e3a8a", margin: 0 }}>
                          CustomerPulse Natural-Language Query Engine
                        </h4>
                      </div>
                      <p style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.55, margin: "0 0 12px 0" }}>
                        Query across all <strong>{customers.length.toLocaleString()} accounts</strong> (India & Global hubs). Every response executes real aggregations and prints the equivalent SQL query.
                      </p>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: 8 }}>
                        {quickPills.slice(0, 4).map((p, i) => (
                          <div
                            key={i}
                            onClick={() => processQuery(p.query)}
                            style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: 8, padding: "8px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#1e40af", fontWeight: 600 }}
                          >
                            {p.icon}
                            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 14, borderBottomLeftRadius: 2, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#0f172a" }}>{m.data.title}</div>
                          <div style={{ fontSize: 11.5, color: "#64748b", marginTop: 2 }}>{m.data.subtitle}</div>
                        </div>
                        <button
                          onClick={() => handleCopy(`${m.data.title}\n${m.data.sql}\n${(m.data.details || []).join("\n")}`, idx)}
                          style={{ background: "#f1f5f9", border: "none", borderRadius: 6, padding: "4px 8px", fontSize: 10.5, color: "#475569", display: "flex", alignItems: "center", gap: 4, cursor: "pointer", flexShrink: 0 }}
                        >
                          {copiedIdx === idx ? <Check size={11} color="#059669" /> : <Copy size={11} />}
                          <span>{copiedIdx === idx ? "Copied" : "Copy"}</span>
                        </button>
                      </div>

                      {m.data.sql && (
                        <div style={{ background: "#0f172a", color: "#e2e8f0", padding: "7px 10px", borderRadius: 8, fontSize: 11, fontFamily: "monospace", display: "flex", alignItems: "center", gap: 6, overflowX: "auto" }}>
                          <Code2 size={13} color="#38bdf8" style={{ flexShrink: 0 }} />
                          <span>{m.data.sql}</span>
                        </div>
                      )}

                      {m.data.stats && (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 8 }}>
                          {m.data.stats.map((s, i) => (
                            <div key={i} style={{ background: s.isDanger ? "#fff1f2" : "#f8fafc", border: `1px solid ${s.isDanger ? "#fecdd3" : "#e2e8f0"}`, borderRadius: 8, padding: "8px 10px" }}>
                              <div style={{ fontSize: 10, color: s.isDanger ? "#be123c" : "#64748b", fontWeight: 700, textTransform: "uppercase" }}>{s.label}</div>
                              <div style={{ fontSize: 13, fontWeight: 800, color: s.isDanger ? "#e11d48" : "#0f172a", marginTop: 2 }}>{s.value}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {m.data.tableRows && m.data.tableRows.length > 0 && (
                        <div style={{ overflowX: "auto" }}>
                          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11.5 }}>
                            <thead>
                              <tr style={{ borderBottom: "1px solid #cbd5e1", color: "#64748b", textAlign: "left" }}>
                                <th style={{ padding: "4px" }}>ID</th>
                                <th style={{ padding: "4px" }}>Customer</th>
                                <th style={{ padding: "4px" }}>Value</th>
                                <th style={{ padding: "4px" }}>Churn Risk</th>
                              </tr>
                            </thead>
                            <tbody>
                              {m.data.tableRows.map((r, i) => (
                                <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                                  <td style={{ padding: "5px 4px", fontWeight: 700, color: "#475569" }}>{r.id}</td>
                                  <td style={{ padding: "5px 4px", fontWeight: 600, color: "#0f172a" }}>{r.name}</td>
                                  <td style={{ padding: "5px 4px", fontWeight: 700, color: "#059669" }}>{r.spend}</td>
                                  <td style={{ padding: "5px 4px", fontWeight: 700, color: "#2563eb" }}>{r.risk}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {m.data.details && (
                        <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "#334155" }}>
                          {m.data.details.map((d, i) => (
                            <div key={i} style={{ display: "flex", gap: 6 }}>
                              <span style={{ color: "#2563eb", fontWeight: 800 }}>•</span>
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {m.data.followUp && (
                        <div style={{ background: "#eff6ff", border: "1px dashed #bfdbfe", borderRadius: 8, padding: "6px 10px", fontSize: 11, color: "#1d4ed8", display: "flex", alignItems: "center", gap: 5 }}>
                          <Sparkles size={11} /> <span>{m.data.followUp}</span>
                        </div>
                      )}
                    </div>
                  )}
                  <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 4, textAlign: m.sender === "user" ? "right" : "left" }}>
                    {m.timestamp}
                  </div>
                </div>

                {m.sender === "user" && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "white", marginTop: 2 }}>
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={15} color="#2563eb" />
                </div>
                <div style={{ background: "#f1f5f9", padding: "8px 14px", borderRadius: 14, fontSize: 12, color: "#475569" }}>
                  Executing aggregation across {customers.length.toLocaleString()} records...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={(e) => { e.preventDefault(); processQuery(inputQuery); }} style={{ display: "flex", gap: 8, width: "100%", alignItems: "center", borderTop: "1px solid #f1f5f9", paddingTop: 10 }}>
            <input
              type="text"
              placeholder="Ask e.g. 'Mumbai high risk', 'Compare Bengaluru vs London', '10015', 'Channel ROI'..."
              className="modern-input"
              style={{ flex: 1, minWidth: 0, background: "#ffffff" }}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
            />
            <button type="submit" className="btn-predict" disabled={isTyping || !inputQuery.trim()} style={{ height: "40px", padding: "0 16px" }}>
              <span>Ask</span>
              <Send size={13} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
