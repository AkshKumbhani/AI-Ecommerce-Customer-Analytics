import React, { useState, useMemo } from "react";
import { Search, Download, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomerExplorer({ customers, formatCurrency, onSelectForAi }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("All");
  const [selectedChannel, setSelectedChannel] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [sortField, setSortField] = useState("total_spend");
  const [sortAsc, setSortAsc] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  const availableCities = useMemo(() => {
    return ["All", ...Array.from(new Set(customers.map((c) => c.city))).sort()];
  }, [customers]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return customers.filter((c) => {
      const matchSearch =
        q === "" ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        String(c.id).includes(q);

      const matchSegment = selectedSegment === "All" || c.segment === selectedSegment;
      const matchChannel = selectedChannel === "All" || c.acquisition_channel === selectedChannel;
      const matchCity = selectedCity === "All" || c.city === selectedCity;

      return matchSearch && matchSegment && matchChannel && matchCity;
    });
  }, [customers, searchTerm, selectedSegment, selectedChannel, selectedCity]);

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
  const safePage = Math.min(currentPage, totalPages);
  const paginated = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const handleExportCSV = () => {
    const headers = "Customer_ID,Name,Email,City,Region,Segment,Total_Spend,Orders,AOV,Recency_Days,Churn_Probability,Risk_Level\n";
    const rows = sorted
      .map(
        (c) =>
          `${c.id},"${c.name}","${c.email}","${c.city}","${c.region}","${c.segment}",${c.total_spend},${c.orders},${c.avg_order_value},${c.last_purchase_days},${c.churn_probability}%,"${c.risk_level}"`
      )
      .join("\n");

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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", flex: 1 }}>
          <div style={{ position: "relative", minWidth: 210, flex: "1 1 220px", maxWidth: 300 }}>
            <Search size={14} style={{ position: "absolute", left: 11, top: 11, color: "#64748b" }} />
            <input
              type="text"
              placeholder="Search name, email, city, ID..."
              className="modern-input"
              style={{ paddingLeft: 32, width: "100%", boxSizing: "border-box" }}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            className="currency-select"
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setCurrentPage(1);
            }}
          >
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city === "All" ? "All Cities" : city}
              </option>
            ))}
          </select>

          <select
            className="currency-select"
            value={selectedSegment}
            onChange={(e) => {
              setSelectedSegment(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Segments</option>
            <option value="VIP Champion">VIP Champion</option>
            <option value="Loyal Customer">Loyal Customer</option>
            <option value="Recent Buyer">Recent Buyer</option>
            <option value="Regular Buyer">Regular Buyer</option>
            <option value="At Risk Customer">At Risk Customer</option>
            <option value="High Churn Risk">High Churn Risk</option>
          </select>

          <select
            className="currency-select"
            value={selectedChannel}
            onChange={(e) => {
              setSelectedChannel(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Channels</option>
            <option value="Organic Search">Organic Search</option>
            <option value="Google Ads">Google Ads</option>
            <option value="Social Media">Social Media</option>
            <option value="Email Marketing">Email Marketing</option>
            <option value="Referral Partner">Referral Partner</option>
          </select>
        </div>

        <button
          onClick={handleExportCSV}
          className="control-pill"
          style={{ color: "#1d4ed8", borderColor: "#93c5fd", background: "#eff6ff" }}
        >
          <Download size={13} /> Export CSV ({sorted.length.toLocaleString()})
        </button>
      </div>

      {/* Table */}
      <div className="data-table-container">
        <table className="enterprise-table">
          <thead>
            <tr>
              <th onClick={() => handleSort("id")} style={{ cursor: "pointer" }}>
                ID <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th>Customer</th>
              <th>City / Region</th>
              <th>Segment</th>
              <th onClick={() => handleSort("total_spend")} style={{ cursor: "pointer" }}>
                Lifetime Spend <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th onClick={() => handleSort("orders")} style={{ cursor: "pointer" }}>
                Orders <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th onClick={() => handleSort("last_purchase_days")} style={{ cursor: "pointer" }}>
                Recency <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th onClick={() => handleSort("churn_probability")} style={{ cursor: "pointer" }}>
                Churn Prob <ArrowUpDown size={11} style={{ verticalAlign: "middle" }} />
              </th>
              <th>Risk Level</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((c) => (
              <tr key={c.id}>
                <td style={{ color: "#475569", fontWeight: 700 }}>#{c.id}</td>
                <td>
                  <strong style={{ color: "#0f172a", display: "block", fontSize: 12.5 }}>{c.name}</strong>
                  <span style={{ fontSize: 10.5, color: "#64748b", display: "block", maxWidth: 165, overflow: "hidden", textOverflow: "ellipsis" }} title={c.email}>
                    {c.email}
                  </span>
                </td>
                <td>
                  <span style={{ color: "#0f172a", fontWeight: 600 }}>{c.city}</span>
                  <span style={{ display: "block", fontSize: 10.5, color: "#64748b" }}>{c.region}</span>
                </td>
                <td>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 9px",
                      borderRadius: 12,
                      background: "#eff6ff",
                      color: "#1d4ed8",
                      border: "1px solid #dbeafe",
                    }}
                  >
                    {c.segment}
                  </span>
                </td>
                <td style={{ fontWeight: 700, color: "#059669" }}>{formatCurrency(c.total_spend)}</td>
                <td style={{ color: "#0f172a", fontWeight: 600 }}>{c.orders}</td>
                <td style={{ color: c.last_purchase_days > 90 ? "#e11d48" : "#475569", fontWeight: 600 }}>
                  {c.last_purchase_days}d ago
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 46, height: 6, background: "#e2e8f0", borderRadius: 4, overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${c.churn_probability}%`,
                          height: "100%",
                          background: c.churn_probability >= 70 ? "#e11d48" : c.churn_probability >= 45 ? "#f59e0b" : "#10b981",
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{c.churn_probability}%</span>
                  </div>
                </td>
                <td>
                  <span
                    className={`risk-level-badge ${
                      c.churn_probability >= 70 ? "badge-high" : c.churn_probability >= 45 ? "badge-medium" : "badge-low"
                    }`}
                  >
                    {c.risk_level}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => onSelectForAi(c)}
                    className="control-pill"
                    style={{ fontSize: 11, padding: "4px 10px", borderColor: "#93c5fd", color: "#1d4ed8", background: "#eff6ff" }}
                  >
                    Inspect →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 12, color: "#475569", flexWrap: "wrap", gap: 10 }}>
        <span>
          Showing <strong>{paginated.length}</strong> of <strong>{sorted.length.toLocaleString()}</strong> accounts (Page {safePage} / {totalPages})
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            disabled={safePage === 1}
            onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
            className="control-pill"
            style={{ opacity: safePage === 1 ? 0.5 : 1 }}
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            className="control-pill"
            style={{ opacity: safePage >= totalPages ? 0.5 : 1 }}
          >
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
