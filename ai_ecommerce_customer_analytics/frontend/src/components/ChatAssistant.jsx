import React, { useState } from "react";
import { MessageSquare, Send, Sparkles, Bot, User, CheckCircle2 } from "lucide-react";

export default function ChatAssistant({ customers, formatCurrency }) {
  const [inputQuery, setInputQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hello! I am your AI E-Commerce Analytics Copilot. You can ask me natural language queries like:\n• 'Show me our top 3 VIP spenders'\n• 'What is our churn risk in Bengaluru?'\n• 'Which acquisition channel has best ROI?'",
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userText = inputQuery.trim();
    const newMessages = [...messages, { sender: "user", text: userText }];
    setInputQuery("");

    // Simulate intelligent NLP processing
    setTimeout(() => {
      let botReply = "";
      const lower = userText.toLowerCase();

      if (lower.includes("vip") || lower.includes("top") || lower.includes("spenders")) {
        const top3 = [...customers].sort((a, b) => b.total_spend - a.total_spend).slice(0, 3);
        botReply = `🏆 Top 3 VIP Spenders in our database:\n` +
          top3.map((c, i) => `${i + 1}. ${c.name} (${c.city}) - Spend: ${formatCurrency(c.total_spend)} | Orders: ${c.orders} | Risk: ${c.churn_probability}%`).join("\n");
      } else if (lower.includes("bengaluru") || lower.includes("bangalore") || lower.includes("city")) {
        const cityCusts = customers.filter((c) => c.city.toLowerCase() === "bengaluru");
        const highRisk = cityCusts.filter((c) => c.churn_probability >= 50);
        botReply = `📍 Bengaluru Customer Intelligence:\n• Total Tracked: ${cityCusts.length} accounts\n• High Churn Risk: ${highRisk.length} (${((highRisk.length / (cityCusts.length || 1)) * 100).toFixed(0)}%)\n• Primary Channel: Google Ads & Direct Brand`;
      } else if (lower.includes("roi") || lower.includes("channel") || lower.includes("acquisition")) {
        botReply = `📈 Marketing Channel Efficiency:\n• Highest ROI: Email Marketing (950% ROI, $4 CAC)\n• Highest Volume: Organic Search (820% ROI, $8 CAC)\n• Highest Risk: Social Media (Requires aggressive retargeting due to 58% average churn)`;
      } else {
        const highRiskCount = customers.filter((c) => c.churn_probability >= 50).length;
        botReply = `📊 Executive Overview for "${userText}":\nWe have ${customers.length} total active enterprise profiles. Currently ${highRiskCount} accounts flag with >50% churn probability. Recommend executing our automated 15% win-back incentive sequence.`;
      }

      setMessages([...newMessages, { sender: "bot", text: botReply }]);
    }, 450);
  };

  return (
    <div className="glass-panel" style={{ border: "1px solid rgba(56, 189, 248, 0.3)" }}>
      <div className="panel-header-v2">
        <div className="panel-title-group">
          <h3>
            <Bot size={16} color="#38bdf8" style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} /> Natural Language Data Copilot ("Chat with Your Analytics")
          </h3>
          <p>Ask operational questions in plain English and receive instant semantic answers</p>
        </div>
        <span className="hero-status-pill"><Sparkles size={12} /> Semantic Search Active</span>
      </div>

      {/* Chat Messages Log */}
      <div style={{ height: "240px", overflowY: "auto", padding: 14, background: "rgba(0, 0, 0, 0.25)", borderRadius: 10, display: "flex", flexDirection: "column", gap: 10 }}>
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-bubble ${m.sender === "user" ? "user" : "assistant"}`} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            {m.sender === "bot" ? <Bot size={16} color="#38bdf8" style={{ flexShrink: 0, marginTop: 2 }} /> : <User size={16} color="#818cf8" style={{ flexShrink: 0, marginTop: 2 }} />}
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0 }}>{m.text}</pre>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <form onSubmit={handleSend} style={{ display: "flex", gap: 10, marginTop: 14 }}>
        <input
          type="text"
          placeholder="Ask anything (e.g. 'Show me top 3 VIP spenders', 'What is our churn risk in Bengaluru?')..."
          className="modern-input"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
        />
        <button type="submit" className="btn-predict">
          Send <Send size={13} />
        </button>
      </form>
    </div>
  );
}
