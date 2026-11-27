import React from "react";
import { Users, DollarSign, ShoppingCart, AlertOctagon, TrendingUp } from "lucide-react";

export default function KpiCards({ customers, currency, formatCurrency }) {
  const totalRevenue = customers.reduce((sum, c) => sum + c.total_spend, 0);
  const totalOrders = customers.reduce((sum, c) => sum + c.orders, 0);
  const avgOrderValue = Math.round(totalRevenue / (totalOrders || 1));
  const highRiskCustomers = customers.filter((c) => c.churn_probability >= 50);
  const churnRate = ((highRiskCustomers.length / (customers.length || 1)) * 100).toFixed(1);
  const totalLtv = customers.reduce((sum, c) => sum + c.predicted_ltv_12m, 0);

  return (
    <div className="kpi-grid">
      <div className="kpi-card-v2 cyan">
        <div className="kpi-top">
          <span className="kpi-label">Enterprise Customers</span>
          <div className="kpi-icon-wrap"><Users size={18} color="#38bdf8" /></div>
        </div>
        <div className="kpi-value">{customers.length.toLocaleString()}</div>
        <div className="kpi-subtext">
          <span className="kpi-growth up"><TrendingUp size={12} /> +18.4%</span> vs previous quarter
        </div>
      </div>

      <div className="kpi-card-v2 emerald">
        <div className="kpi-top">
          <span className="kpi-label">Annual Gross Revenue</span>
          <div className="kpi-icon-wrap"><DollarSign size={18} color="#10b981" /></div>
        </div>
        <div className="kpi-value">{formatCurrency(totalRevenue)}</div>
        <div className="kpi-subtext">
          <span className="kpi-growth up"><TrendingUp size={12} /> +24.2%</span> YoY expansion
        </div>
      </div>

      <div className="kpi-card-v2 amber">
        <div className="kpi-top">
          <span className="kpi-label">Blended AOV</span>
          <div className="kpi-icon-wrap"><ShoppingCart size={18} color="#f59e0b" /></div>
        </div>
        <div className="kpi-value">{formatCurrency(avgOrderValue)}</div>
        <div className="kpi-subtext">
          <span className="kpi-growth up"><TrendingUp size={12} /> +9.1%</span> repeat basket size
        </div>
      </div>

      <div className="kpi-card-v2 rose">
        <div className="kpi-top">
          <span className="kpi-label">Predictive Churn Rate</span>
          <div className="kpi-icon-wrap"><AlertOctagon size={18} color="#f43f5e" /></div>
        </div>
        <div className="kpi-value">{churnRate}%</div>
        <div className="kpi-subtext">
          <span style={{ color: "#fb7185", fontWeight: 700 }}>{highRiskCustomers.length} accounts</span> need immediate retention
        </div>
      </div>
    </div>
  );
}
