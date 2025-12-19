
import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'

const OperatorAssigned = () => {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState("all")
  async function load() {
    try {
      const { data } = await api.get(`/requests/my/assigned`, {
        params: { status }
      });
      setItems(data.requests || [])
    } catch (err) {
      console.log(err)
    }
  }
  async function updateStatus(id, newStatus) {
    try {
      await api.put(`/requests/${id}/status`, { status: newStatus });
      load();
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    load()
  }, [status])

  return (
    <div className="operator-assigned">
      {/* header */}
      <div className="header">
        <h2>Assigned Requests</h2>
        {/* filter */}
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="all">All</option>
          <option value="assigned">Assigned</option>
          <option value="onway">On the Way</option>
          <option value="progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      {/* table */}
      <table>
        <thead>
          <tr>
            <th>Ticket</th>
            <th>Ward</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(row => (
            <tr key={row.id}>
              <td>{row.ticketId}</td>
              <td>{row.ward}</td>
              <td>
                <span className={`status-badge ${row.status}`}>
                  {row.status}
                </span>
              </td>
               <td>
                <button onClick={() => updateStatus(row.id, "onway")}>
                  On the Way
                </button>
                <button onClick={() => updateStatus(row.id, "progress")}>
                  In Progress
                </button>
                <button onClick={() => updateStatus(row.id, "completed")}>
                  Completed
                </button>
                <button onClick={() => updateStatus(row.id, "rejected")}>
                  Rejected
                </button>
              </td>
            </tr>
          )

          )}
        </tbody>
      </table>
    </div>
  )
}

export default OperatorAssigned
