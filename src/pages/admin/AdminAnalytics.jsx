

import React, { useEffect, useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, CartesianGrid } from "recharts"
import { api } from '../../services/api'
import "./AdminAnalytics.css"


const AdminAnalytics = () => {
  const [data, setData] = useState(null)
  useEffect(() => {
    (async () => {
      const analytics = await api.get("/admin/analytics");
      console.log("API /admin/analytics response =", analytics);
      setData(analytics);
    })();
  }, []);
  if (!data) return <div className="admin-analytics">Loading...</div>

  const wardData = data.requestsPerWard.map(item => ({
    ward: item.ward,
    count: item.count,
  }))
  const statusData = data.requestsPerStatus.map(item => ({
    status: item.status,
    count: item.count,
  }));
  const wasteData = data.requestsPerWasteType.map(item => ({
    name: item.type,
    value: item.count,
  }));
  const colors = ["#6366f1", "#f59e0b", "#ef4444", "#10b981", "#3b82f6"];

  // Step 8: top operators
  const operatorData = data.activeOperators.map(item => ({
    name: item.name,
    count: item.count,
  }));

  return (
    <div className="admin-analytics">
      <h2>Analytics</h2>

      {/* Requests per Ward */}
      <div className="chart-block">
        <h3>Requests per Ward</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={wardData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ward" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Requests per Status */}
      <div className="chart-block">
        <h3>Requests per Status</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={statusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Requests per Waste */}
      <div className="chart-block">
        <h3>Requests by Waste Type</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={wasteData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              {wasteData.map((entry, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top operators */}
      <div className="chart-block">
        <h3>Top Operators</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={operatorData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-10} textAnchor="end" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Step 9: Key Stats */}
      <div className="analytics-stats">
        <div className="card">
          <p>Avg. Completion Time (hours)</p>
          <h3>{data.avgCompletionTime}</h3>
        </div>

        <div className="card warning">
          <p>SLA Breaches</p>
          <h3>{data.slaBreaches}</h3>
        </div>

        <div className="card">
          <p>Total Requests</p>
          <h3>{data.totalRequests}</h3>
        </div>
      </div>

    </div>
  )
}

export default AdminAnalytics