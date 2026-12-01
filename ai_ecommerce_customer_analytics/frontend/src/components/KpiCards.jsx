import React from "react";
import { Users, DollarSign, ShoppingCart, AlertOctagon, TrendingUp } from "lucide-react";

export default function KpiCards({ customers, formatCurrency }) {
  const totalRevenue = customers.reduce((sum, c) => sum + c.total_spend, 0);
  const totalOrders = customers.reduce((sum, c) => sum + c.orders, 0);
  const avgOrderValue = Math.round(totalRevenue / (totalOrders || 1));
  const highRiskCustomers = customers.filter((c) => c.churn_probability >= 50);
  const churnRate = ((highRiskCustomers.length / (customers.length || 1)) * 100).toFixed(1);
  const totalLtv = customers.reduce((sum, c) => sum + c.predicted_ltv_12m, 0);
  const vipCount = customers.filter((c) => c.segment === "VIP Champion").length;

  return (
    <div className="kpi-grid">
      <div className="kpi-card-v2 cyan">
        <div className="kpi-top">
          <span className="kpi-label">Evaluated Accounts</span>
          <div className="kpi-icon-wrap"><Users size={18} color="#0284c7" /></div>
        </div>
        <div className="kpi-value">{customers.length.toLocaleString()}</div>
        <div className="kpi-subtext">
          <span className="kpi-growth up"><TrendingUp size={12} /> {vipCount.toLocaleString()} VIPs</span> in active cohort
        </div>
      </div>

      <div className="kpi-card-v2 emerald">
        <div className="kpi-top">
          <span className="kpi-label">Gross Customer Spend</span>
          <div className="kpi-icon-wrap"><DollarSign size={18} color="#059669" /></div>
        </div>
        <div className="kpi-value">{formatCurrency(totalRevenue)}</div>
        <div className="kpi-subtext">
          12M Forecast LTV: <strong>{formatCurrency(totalLtv)}</strong>
        </div>
      </div>

      <div className="kpi-card-v2 amber">
        <div className="kpi-top">
          <span className="kpi-label">Blended AOV</span>
          <div className="kpi-icon-wrap"><ShoppingCart size={18} color="#d97706" /></div>
        </div>
        <div className="kpi-value">{formatCurrency(avgOrderValue)}</div>
        <div className="kpi-subtext">
          Across <strong>{totalOrders.toLocaleString()}</strong> completed orders
        </div>
      </div>

      <div className="kpi-card-v2 rose">
        <div className="kpi-top">
          <span className="kpi-label">ML Predicted Churn</span>
          <div className="kpi-icon-wrap"><AlertOctagon size={18} color="#e11d48" /></div>
        </div>
        <div className="kpi-value">{churnRate}%</div>
        <div className="kpi-subtext">
          <span style={{ color: "#e11d48", fontWeight: 700 }}>{highRiskCustomers.length.toLocaleString()} accounts</span> ≥ 50% risk
        </div>
      </div>
    </div>
  );
}
