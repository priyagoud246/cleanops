import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import "./MyRequests.css";

const MyRequests = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/requests");
        // Backend shapes can vary. Try a few common variations:
        // 1) { data: [...] }
        // 2) { data: { data: [...] } }
        // 3) [...]
        const list =
          res?.data?.data ?? // res.data.data
          res?.data ??       // res.data
          res;               // res
        setItems(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to load requests", err);
        setError("Failed to load your requests. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const statusClass = (status) => {
    if (!status) return "badge badge-default";
    const s = status.toString().toLowerCase();
    if (s === "open" || s === "pending") return "badge badge-warning";
    if (s === "in-progress" || s === "in progress" || s === "processing")
      return "badge badge-info";
    if (s === "completed" || s === "done" || s === "closed")
      return "badge badge-success";
    if (s === "rejected" || s === "cancelled" || s === "failed")
      return "badge badge-danger";
    return "badge badge-default";
  };

  if (loading) {
    return (
      <div className="my-requests-page">
        <h1>My Requests</h1>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="my-requests-page">
      <div className="header">
        <h1>My Requests</h1>
        <Link to="/raise-request" className="btn btn-primary">
          Raise Request
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      {items.length === 0 ? (
        <div className="empty-card">
          <p>No requests yet.</p>
          <Link to="/raise-request" className="btn btn-secondary">
            Raise Request
          </Link>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Ticket</th>
                <th>Ward</th>
                <th>Waste</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {items.map((r) => (
                <tr key={r._id || r.ticketId || JSON.stringify(r)}>
                  <td>{r.ticketId || r._id || "—"}</td>
                  <td>{r.ward || "—"}</td>
                  <td>{r.wasteType || "—"}</td>
                  <td>
                    <span className={statusClass(r.status)}>{r.status || "N/A"}</span>
                  </td>
                  <td>
                    <Link to={`/request/${r._id}`} className="view-link">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyRequests;