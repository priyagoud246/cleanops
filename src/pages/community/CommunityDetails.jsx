import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import "./CommunityDetails.css";

const CommunityDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("")

  const load = async () => {
    try {
      const res = await api.get(`/community/${id}`);
      setProject(res); // <-- THIS must match list logic
    } catch (err) {
      console.log("Failed to load project", err);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  // Join project
  const join = async () => {
    try {
      await api.post(`/community/${id}/join`);
      load();
    } catch (err) {
      console.log("Join failed", err);
    }
  };

  // Leave project
  const leave = async () => {
    try {
      await api.post(`/community/${id}/leave`);
      load();
    } catch (err) {
      console.log("Leave failed", err);
    }
  };

  // Add note
  const addNote = async () => {
    if (!note.trim()) return;

    try {
      const fd = new FormData();
      fd.append("note", note);

      await api.post(`/community/${id}/notes`, fd);

      setNote("");
      setMessage("Note added");
      setTimeout(() => setMessage(""), 1500);
      load();
    } catch (err) {
      console.log("Add note failed", err);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!project) return <div className="loading">Loading...</div>;

  if (!project.title) {
    return (
      <pre style={{ color: "red" }}>
        {JSON.stringify(project, null, 2)}
      </pre>
    );
  }

  const isParticipant = user && project.participants?.some(p => p._id === user._id);
  const isOrganizer =
  user && project.organizer?._id === user._id;

  return (
    <div className="community-details">
      <h1>{project.title}</h1>

      <div className="chips">
        <span className="chip">{project.status}</span>
        <span className="chip">Ward: {project.ward}</span>
      </div>

      <p className="description">{project.description}</p>

      {/* Join and Leave buttons */}
      {user && (
        <div className="actions">
          {!isParticipant && (
            <button className="join-btn" onClick={join}>
              Join Project
            </button>
          )}

          {isParticipant && !isOrganizer && (
            <button className="leave-btn" onClick={leave}>
              Leave Project
            </button>
          )}
        </div>
      )}

      {/* Notes Section */}
      <h2>Notes</h2>
      <ul className="notes-list">
        {project.notes?.length > 0 ? (
          project.notes.map((n, index) => (
            <li key={index} className="note-item">
              <b>{n.user?.name || "User"}:</b> {n.note}
            </li>
          ))
        ) : (
          <p>No notes yet</p>
        )}
      </ul>

      {/* Add Note */}
      {isParticipant && (
        <div className="add-note">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a note..."
          />
          <button onClick={addNote}>Add Note</button>

          {message && <p className="success">{message}</p>}
        </div>
      )}
    </div>
  );
};

export default CommunityDetails;