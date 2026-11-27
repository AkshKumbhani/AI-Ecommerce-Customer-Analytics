import React, { useState, useMemo } from "react";
import { Search, Download, ArrowUpDown, ChevronLeft, ChevronRight, Filter } from "lucide-react";

export default function CustomerExplorer({ customers, formatCurrency, onSelectForAi }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("All");
  const [selectedChannel, setSelectedChannel] = useState("All");
  const [sortField, setSortField] = useState("total_spend");
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const matchSearch =
        searchTerm === "" ||
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(c.id).includes(searchTerm);

      const matchSegment = selectedSegment === "All" || c.segment === selectedSegment;
      const matchChannel = selectedChannel === "All" || c.acquisition_channel === selectedChannel;

      return matchSearch && matchSegment && matchChannel;
    });
  }, [customers, searchTerm, selectedSegment, selectedChannel]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const valA = a[sortField];
      const valB = b[sortField];
      if (typeof valA === "string") {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortAsc ? valA - valB : valB - valA;
    });
  }, [filtered, sortField, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleExportCSV = () => {
    const headers = "Customer_ID,Name,Email,City,Segment,Total_Spend,Orders,AOV,Recency_Days,Churn_Probability,Risk_Level\n";
    const rows = sorted.map((c) =>
      `${c.id},"${c.name}","${c.email}","${c.city}","${c.segment}",${c.total_spend},${c.orders},${c.avg_order_value},${c.last_purchase_days},${c.churn_probability}%,"${c.risk_level}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `customer_analytics_export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass-panel">
      {/* Controls Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {/* Search Input */}
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 12, top: 12, color: "#64748b" }} />
            <input
              type="text"
              placeholder="Search name, email, city, ID..."
              className="modern-input"
              style={{ paddingLeft: 34, width: 260 }}
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>

          {/* Segment Filter */}
          <select
            className="currency-select"
            value={selectedSegment}
            onChange={(e) => { setSelectedSegment(e.target.value); setCurrentPage(1); }}
          >
            <option value="All">All Segments</option>
            <option value="VIP Champion">VIP Champion</option>
            <option value="Loyal Customer">Loyal Customer</option>
            <option value="Recent Buyer">Recent Buyer</option>
            <option value="At Risk Customer">At Risk Customer</option>
            <option value="High Churn Risk">High Churn Risk</option>
          </select>

          {/* Channel Filter */}
          <select
            className="currency-select"
            value={selectedChannel}
            onChange={(e) => { setSelectedChannel(e.target.value); setCurrentPage(1); }}
          >
            <option value="All">All Channels</option>
            <option value="Google Ads">Google Ads</option>
            <option value="Organic Search">Organic Search</option>
            <option value="Social Media">Social Media</option>
            <option value="Email Marketing">Email Marketing</option>
            <option value="Referral Partner">Referral Partner</option>
            <option value="Direct / Brand">Direct / Brand</option>
          </select>
        </div>

        <button onClick={handleExportCSV} className="control-pill" style={{ color: "#38bdf8", borderColor: "rgba(56, 189, 248, 0.3)" }}>
          <Download size={13} /> Export CSV ({sorted.length})
        </button>
      </div>

      {/* Table */}
      <div className="data-table-container">
        <table className="enterprise-table">
          <thead>
            <tr>
              <th onClick={() => { setSortField("id"); setSortAsc(!sortAsc); }} style={{ cursor: "pointer" }}>
                ID <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th>Customer</th>
              <th>City</th>
              <th>Segment</th>
              <th onClick={() => { setSortField("total_spend"); setSortAsc(!sortAsc); }} style={{ cursor: "pointer" }}>
                Lifetime Spend <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th>Orders</th>
              <th>Recency</th>
              <th onClick={() => { setSortField("churn_probability"); setSortAsc(!sortAsc); }} style={{ cursor: "pointer" }}>
                Churn Probability <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th>Risk Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((c) => (
              <tr key={c.id}>
                <td style={{ color: "#94a3b8", fontWeight: 700 }}>#{c.id}</td>
                <td>
                  <strong style={{ color: "#f8fafc", display: "block" }}>{c.name}</strong>
                  <span style={{ fontSize: 11, color: "#64748b" }}>{c.email}</span>
                </td>
                <td style={{ color: "#cbd5e1" }}>{c.city}</td>
                <td>
                  <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 12, background: "rgba(255, 255, 255, 0.05)", color: "#a5b4fc" }}>
                    {c.segment}
                  </span>
                </td>
                <td style={{ fontWeight: 700, color: "#34d399" }}>{formatCurrency(c.total_spend)}</td>
                <td style={{ color: "#f8fafc" }}>{c.orders}</td>
                <td style={{ color: c.last_purchase_days > 60 ? "#fb7185" : "#94a3b8" }}>{c.last_purchase_days}d ago</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 45, height: 6, background: "rgba(255, 255, 255, 0.1)", borderRadius: 4, overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${c.churn_probability}%`,
                          height: "100%",
                          background: c.churn_probability >= 70 ? "#f43f5e" : c.churn_probability >= 40 ? "#f59e0b" : "#10b981",
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{c.churn_probability}%</span>
                  </div>
                </td>
                <td>
                  <span
                    className={`risk-level-badge ${
                      c.churn_probability >= 70 ? "badge-high" : c.churn_probability >= 40 ? "badge-medium" : "badge-low"
                    }`}
                  >
                    {c.risk_level}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => onSelectForAi(c)}
                    className="control-pill"
                    style={{ fontSize: 11, padding: "4px 10px", borderColor: "rgba(99, 102, 241, 0.4)", color: "#a5b4fc" }}
                  >
                    AI Profile →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 12, color: "#94a3b8" }}>
        <span>Showing {paginated.length} of {sorted.length} filtered customers</span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="control-pill"
            style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <span>Page {currentPage} of {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="control-pill"
            style={{ opacity: currentPage === totalPages ? 0.5 : 1 }}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
