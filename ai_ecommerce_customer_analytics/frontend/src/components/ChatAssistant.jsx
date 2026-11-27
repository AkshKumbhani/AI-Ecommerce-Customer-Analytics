import React, { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Sparkles, ArrowUpRight } from "lucide-react";

export default function ChatAssistant({ customers, formatCurrency }) {
  const [inputQuery, setInputQuery] = useState("");
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am your AI E-Commerce Analytics Copilot. Ask me any operational or financial question about your customer data, churn risks, or marketing ROI.",
    },
  ]);

  const quickPrompts = [
    "Top 3 VIP spenders",
    "Churn risk in Bengaluru?",
    "Best ROI channel?",
    "Critical danger accounts?",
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
      } else if (lower.includes("roi") || lower.includes("channel") || lower.includes("acquisition")) {
        botReply = `📈 Marketing Channel Efficiency Matrix:\n\n• Highest ROI: Email Marketing (950% ROI, $4 CAC)\n• Highest Volume: Organic Search (820% ROI, $8 CAC)\n• Highest Attention Needed: Social Media (Requires aggressive retargeting due to 58% average churn)`;
      } else if (lower.includes("critical") || lower.includes("danger") || lower.includes("churn")) {
        const critical = customers.filter((c) => c.churn_probability >= 70);
        botReply = `🚨 Critical Churn Summary:\n\nCurrently ${critical.length} accounts have a churn probability >70%.\nCombined 12M LTV at risk: ${formatCurrency(critical.reduce((sum, c) => sum + c.predicted_ltv_12m, 0))}.\nRecommended Action: Trigger automated 20% win-back incentive sequences immediately.`;
      } else {
        const highRiskCount = customers.filter((c) => c.churn_probability >= 50).length;
        botReply = `📊 Executive Briefing for "${userText}":\n\nDatabase contains ${customers.length} enterprise accounts. Currently ${highRiskCount} profiles exceed the 50% churn probability threshold. Explore the 'AI Churn Studio' tab for individual SHAP feature breakdowns.`;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    }, 400);
  };

  const handleSend = (e) => {
    e.preventDefault();
    processQuery(inputQuery);
  };

  return (
    <div className="glass-panel" style={{ border: "1px solid #bfdbfe", padding: "16px", borderRadius: 14, width: "100%", boxSizing: "border-box" }}>
      {/* Copilot Header */}
      <div className="panel-header-v2" style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: 12, marginBottom: 14 }}>
        <div className="panel-title-group">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Bot size={18} color="#2563eb" />
            </div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>
                AI Analytics Copilot
              </h3>
              <p style={{ fontSize: 11.5, color: "#64748b" }}>
                Ask business questions in natural English
              </p>
            </div>
          </div>
        </div>
        <span className="hero-status-pill" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", padding: "4px 8px", fontSize: 11 }}>
          <Sparkles size={11} color="#059669" /> NLP Ready
        </span>
      </div>

      {/* Suggested Quick Prompt Pills */}
      <div style={{ marginBottom: 14 }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "#475569", display: "block", marginBottom: 6 }}>
          💡 Suggested Inquiries:
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              type="button"
              className="control-pill"
              onClick={() => processQuery(prompt)}
              style={{
                background: "#f8fafc",
                borderColor: "#cbd5e1",
                fontSize: 11,
                padding: "4px 9px",
                color: "#1e40af",
              }}
            >
              <span>{prompt}</span>
              <ArrowUpRight size={11} color="#2563eb" />
            </button>
          ))}
        </div>
      </div>

      {/* Modern Clean Chat Container */}
      <div
        style={{
          height: "320px",
          overflowY: "auto",
          padding: "12px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "100%",
          boxSizing: "border-box",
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
            {m.sender === "bot" && (
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#eff6ff", border: "1px solid #bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Bot size={15} color="#2563eb" />
              </div>
            )}

            <div
              style={{
                maxWidth: "88%",
                padding: "10px 14px",
                borderRadius: 12,
                fontSize: 12.5,
                lineHeight: 1.5,
                boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
                wordBreak: "break-word",
                overflowWrap: "anywhere",
                ...(m.sender === "user"
                  ? {
                      background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
                      color: "#ffffff",
                      borderBottomRightRadius: 2,
                    }
                  : {
                      background: "#ffffff",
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

      {/* Input Form Bar */}
      <form onSubmit={handleSend} style={{ display: "flex", gap: 8, marginTop: 12, width: "100%", boxSizing: "border-box" }}>
        <input
          type="text"
          placeholder="Ask Copilot (e.g. VIP spenders, Churn risk)..."
          className="modern-input"
          style={{
            background: "#ffffff",
            padding: "10px 12px",
            fontSize: 12.5,
            borderColor: "#cbd5e1",
            flex: 1,
            minWidth: 0,
          }}
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
        />
        <button
          type="submit"
          className="btn-predict"
          style={{ padding: "0 16px", height: "40px", flexShrink: 0 }}
        >
          <span>Send</span>
          <Send size={12} />
        </button>
      </form>
    </div>
  );
}
