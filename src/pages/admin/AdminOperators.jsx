

import React, { useEffect, useMemo, useState } from 'react'
import { api } from '../../services/api';
import './AdminOperators.css'


const AdminOperators = () => {
  const [operators, setOperators] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    ward: ""
  });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/operators");
      setOperators(res || []);
    } catch (err) {
      setError("Failed to load operators", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load()
  }, [])
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const create = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    try {
      setLoading(true);
      await api.post("/admin/operators", form);
      setMsg("Operator created successfully");
      setForm({ name: "", email: "", password: "", phone: "", ward: "" });
      await load();
    } catch (err) {
      setError(err.message || "Failed to create operator");
    } finally {
      setLoading(false);
    }
  };
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return operators;

    return operators.filter((op) =>
      [op.name, op.email, op.phone, op.ward]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [operators, search]);

  return (
     <div className="admin-operators-page">
      <h1>Operators</h1>
      <p>Create and manage operation staff</p>

      {msg && <div className="success">{msg}</div>}
      {error && <div className="error">{error}</div>}

      <div className="grid">
        {/* Left Panel */}
        <div className="left">
          <h2>Create Operator</h2>

          <form onSubmit={create}>
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              name="password"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
            />

            <input
              name="ward"
              placeholder="Ward"
              value={form.ward}
              onChange={handleChange}
            />

            <button disabled={loading}>
              {loading ? "Saving…" : "Create"}
            </button>
          </form>
        </div>

        {/* Right Panel */}
        <div className="right">
          <div className="search-row">
            <input
              placeholder="Search by name or ward"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading && <div>Loading...</div>}

          {!loading && filtered.length === 0 && <div>No operators found</div>}

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Ward</th>
                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((op) => (
                <tr key={op.id}>
                  <td>{op.name}</td>
                  <td>{op.email}</td>
                  <td>{op.phone}</td>
                  <td>{op.ward}</td>
                  <td>{new Date(op.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>
    </div>
  )
}

export default AdminOperators