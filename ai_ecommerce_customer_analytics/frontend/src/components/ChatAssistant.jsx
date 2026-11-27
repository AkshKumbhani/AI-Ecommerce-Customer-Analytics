import React, { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Sparkles, ArrowUpRight, ShieldAlert, BarChart3, Database, RefreshCw, Zap } from "lucide-react";

export default function ChatAssistant({ customers, formatCurrency }) {
  const [inputQuery, setInputQuery] = useState("");
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome! I am CustomerPulse Copilot, your real-time data science assistant. I continuously evaluate 120 enterprise customer accounts, RFM segments, and machine learning churn probabilities.\n\nClick any topic on the left or type a custom question below to get started!",
    },
  ]);

  const capabilities = [
    {
      category: "Customer Insights",
      icon: <Database size={14} color="#2563eb" />,
      items: [
        { title: "Top 3 VIP Spenders", query: "Show me our top 3 VIP spenders" },
        { title: "High Value Regular Accounts", query: "Who are our top customers with >15 orders?" },
      ],
    },
    {
      category: "Risk & Churn Prevention",
      icon: <ShieldAlert size={14} color="#e11d48" />,
      items: [
        { title: "Critical Danger Churn Accounts", query: "How many accounts are in critical danger?" },
        { title: "Regional Risk in Bengaluru", query: "What is our churn risk in Bengaluru?" },
      ],
    },
    {
      category: "Marketing ROI & Channels",
      icon: <BarChart3 size={14} color="#059669" />,
      items: [
        { title: "Highest ROI Channels", query: "Which acquisition channel has best ROI?" },
        { title: "Organic Search Revenue", query: "What is our organic search acquisition revenue?" },
      ],
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const processQuery = (queryText) => {
    if (!queryText.trim()) return;

    const userText = queryText.trim();
    const newMessages = [...messages, { sender: "user", text: userText }];
    setMessages(newMessages);
    setInputQuery("");

    setTimeout(() => {
      let botReply = "";
      const lower = userText.toLowerCase();

      if (lower.includes("vip") || lower.includes("top") || lower.includes("spenders")) {
        const top3 = [...customers].sort((a, b) => b.total_spend - a.total_spend).slice(0, 3);
        botReply = `🏆 Top 3 VIP Spenders in our database:\n\n` +
          top3.map((c, i) => `${i + 1}. ${c.name} (${c.city})\n   • Lifetime Spend: ${formatCurrency(c.total_spend)}\n   • Completed Orders: ${c.orders}\n   • Churn Risk: ${c.churn_probability}% (${c.risk_level})`).join("\n\n");
      } else if (lower.includes("bengaluru") || lower.includes("bangalore") || lower.includes("city")) {
        const cityCusts = customers.filter((c) => c.city.toLowerCase() === "bengaluru");
        const highRisk = cityCusts.filter((c) => c.churn_probability >= 50);
        botReply = `📍 Bengaluru Regional Analytics:\n\n• Total Tracked Profiles: ${cityCusts.length} accounts\n• High Churn Risk: ${highRisk.length} (${((highRisk.length / (cityCusts.length || 1)) * 100).toFixed(0)}%)\n• Primary Inflow: Google Ads & Direct Organic\n• Strategic Action: Priority dispatch for 2-day delivery SLA.`;
      } else if (lower.includes("roi") || lower.includes("channel") || lower.includes("acquisition") || lower.includes("organic")) {
        botReply = `📈 Marketing Channel Efficiency Matrix:\n\n• Highest ROI: Email Marketing (950% ROI, $4 CAC)\n• Highest Volume: Organic Search (820% ROI, $8 CAC)\n• Highest Attention Needed: Social Media (Requires aggressive retargeting due to 58% average churn)`;
      } else if (lower.includes("critical") || lower.includes("danger") || lower.includes("churn")) {
        const critical = customers.filter((c) => c.churn_probability >= 70);
        botReply = `🚨 Critical Churn Summary:\n\nCurrently ${critical.length} accounts have a churn probability >70%.\nCombined 12M LTV at risk: ${formatCurrency(critical.reduce((sum, c) => sum + c.predicted_ltv_12m, 0))}.\nRecommended Action: Trigger automated 20% win-back incentive sequences immediately.`;
      } else {
        const highRiskCount = customers.filter((c) => c.churn_probability >= 50).length;
        botReply = `📊 Executive Briefing for "${userText}":\n\nDatabase contains ${customers.length} enterprise accounts. Currently ${highRiskCount} profiles exceed the 50% churn probability threshold. Explore the 'AI Churn Studio' tab for individual SHAP feature breakdowns.`;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    }, 380);
  };

  const handleSend = (e) => {
    e.preventDefault();
    processQuery(inputQuery);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "18px", width: "100%", alignItems: "stretch", marginTop: 4 }}>
      {/* Left Sidebar: Knowledge & Capability Library */}
      <div className="glass-panel" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "14px", height: "550px" }}>
        <div>
          <span className="hero-badge-tag" style={{ background: "#eff6ff", color: "#1d4ed8", border: "1px solid #bfdbfe", marginBottom: 6 }}>
            <Sparkles size={11} style={{ marginRight: 4 }} /> Knowledge Base
          </span>
          <h4 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>Copilot Queries</h4>
          <p style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Click any card to ask AI instantly</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, overflowY: "auto", flex: 1, paddingRight: 4 }}>
          {capabilities.map((cat, i) => (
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
                    <span>{item.title}</span>
                    <ArrowUpRight size={11} color="#2563eb" style={{ flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Chat Window */}
      <div className="glass-panel" style={{ padding: "18px 20px", display: "flex", flexDirection: "column", height: "550px", position: "relative" }}>
        {/* Header (Clean, padded, fully in view) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: 14, marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
              <Bot size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>CustomerPulse AI Copilot</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11.5, color: "#059669", fontWeight: 700 }}>
                <span className="status-dot-pulse" style={{ width: 6, height: 6 }} /> Active • 120 Accounts Connected
              </div>
            </div>
          </div>
          <button
            onClick={() => setMessages([{ sender: "bot", text: "Conversation history refreshed. How can I assist you with your analytics data?" }])}
            className="control-pill"
            style={{ fontSize: 11, padding: "5px 10px", gap: 4 }}
          >
            <RefreshCw size={11} /> Reset
          </button>
        </div>

        {/* Messages Stream */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            paddingRight: 6,
            marginBottom: 14,
          }}
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: m.sender === "user" ? "flex-end" : "flex-start",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              {m.sender === "bot" && (
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Bot size={15} color="#2563eb" />
                </div>
              )}

              <div
                style={{
                  maxWidth: "80%",
                  padding: "12px 16px",
                  borderRadius: 14,
                  fontSize: 13,
                  lineHeight: 1.6,
                  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
                  ...(m.sender === "user"
                    ? {
                        background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
                        color: "#ffffff",
                        borderBottomRightRadius: 2,
                      }
                    : {
                        background: "#f8fafc",
                        color: "#1e293b",
                        border: "1px solid #e2e8f0",
                        borderBottomLeftRadius: 2,
                      }),
                }}
              >
                <div style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0, fontWeight: 500 }}>
                  {m.text}
                </div>
              </div>

              {m.sender === "user" && (
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "white" }}>
                  <User size={14} />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} style={{ display: "flex", gap: 10, width: "100%" }}>
          <input
            type="text"
            placeholder="Ask Copilot anything about customers, revenue, churn, or marketing..."
            className="modern-input"
            style={{
              background: "#ffffff",
              padding: "12px 16px",
              fontSize: 13,
              borderColor: "#cbd5e1",
              borderRadius: 10,
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            }}
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
          />
          <button
            type="submit"
            className="btn-predict"
            style={{ padding: "0 22px", height: "46px", borderRadius: 10 }}
          >
            <span>Ask</span>
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
