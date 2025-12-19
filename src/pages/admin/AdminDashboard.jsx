
import React, { useEffect, useMemo, useState } from "react";
import { api } from "../../services/api";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [summary, setSummary] = useState({});
  const [items, setItems] = useState([]);
  const [operators, setOperators] = useState([]);
  const [filters, setFilters] = useState({
    ward: "",
    status: "",
    wasteType: "",
  });
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(true);

  // selected request
  const selectedRequest = useMemo(() => {
    if (!Array.isArray(items)) return null;
    return items.find((r) => r._id === selectedId) || null;
  }, [items, selectedId]);

  // summary
  async function loadSummary() {
    try {
      const res = await api.get("/admin/dashboard");
      setSummary(res);
    } catch (err) {
      console.error("Summary error", err);
    }
  }

  // requests
  async function loadRequests() {
    setLoading(true);
    try {
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v)
      );

      const query = new URLSearchParams(activeFilters).toString();
      const res = await api.get(`/requests${query ? `?${query}` : ""}`);

      const list = Array.isArray(res)
        ? res
        : Array.isArray(res?.data)
          ? res.data
          : [];

      setItems(list);

      if (list.length && !selectedId) {
        setSelectedId(list[0]._id);
      }
    } catch (err) {
      console.error("Requests error", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  // operators
  async function loadOperators() {
    try {
      const res = await api.get("/admin/operators");
      setOperators(Array.isArray(res) ? res : res?.data || []);
    } catch (err) {
      console.error("Operators error", err);
    }
  }

  useEffect(() => {
    loadSummary();
    loadOperators();
  }, []);

  useEffect(() => {
    loadRequests();
  }, [filters]);

  async function updateStatus(id, status) {
    await api.put(`/requests/${id}/status`, { status });
    loadRequests();
    loadSummary();
  }

  async function assignOperator(id, operatorId) {
    await api.put(`/requests/${id}/assign`, { operatorId });
    loadRequests();
    loadSummary();
  }

  return (
    <div className="admin-dashboard">
      <h2 className="page-title">Admin Workspace</h2>

      {/* summary */}
      <div className="summary-section">
        <div className="card">Today's Requests <span>{summary.today || 0}</span></div>
        <div className="card pending">Pending <span>{summary.pending || 0}</span></div>
        <div className="card success">Completed Today <span>{summary.completedToday || 0}</span></div>
        <div className="card danger">SLA Breaches <span>{summary.slaBreaches || 0}</span></div>
      </div>

      {/* filters */}
      <div className="filters">
        <input
          placeholder="Ward"
          value={filters.ward}
          onChange={(e) => setFilters({ ...filters, ward: e.target.value })}
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
        </select>
        <select
          value={filters.wasteType}
          onChange={(e) => setFilters({ ...filters, wasteType: e.target.value })}
        >
          <option value="">All Waste</option>
          <option value="sewage">Sewage</option>
          <option value="household">Household</option>
          <option value="industrial">Industrial</option>
        </select>
      </div>

      {/* split layout */}
      <div className="split">
        {/* left */}
        <div className="left">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Citizen</th>
                <th>Ward</th>
                <th>Waste</th>
                <th>Status</th>
                <th>Assigned</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="empty-row">Loading…</td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">No requests found</td>
                </tr>
              ) : (
                items.map((r) => (
                  <tr
                    key={r._id}
                    className={selectedId === r._id ? "active-row" : ""}
                    onClick={() => setSelectedId(r._id)}
                  >
                    <td>#{r._id.slice(-4)}</td>
                    <td>{r.citizenName}</td>
                    <td>{r.ward}</td>
                    <td>{r.wasteType}</td>
                    <td>{r.status}</td>
                    <td>{r.operator?.name || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* right */}
        <div className="right">
          {!selectedRequest ? (
            <p>Select a request to view details</p>
          ) : (
            <>
              <h3>Ticket #{selectedRequest._id}</h3>

              <select
                value={selectedRequest.status}
                onChange={(e) =>
                  updateStatus(selectedRequest._id, e.target.value)
                }
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>

              <select
                value={selectedRequest.operator?._id || ""}
                onChange={(e) =>
                  assignOperator(selectedRequest._id, e.target.value)
                }
              >
                <option value="">Assign Operator</option>
                {operators.map((op) => (
                  <option key={op._id} value={op._id}>
                    {op.name}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;