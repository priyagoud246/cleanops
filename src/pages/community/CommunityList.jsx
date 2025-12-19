
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import "./CommunityList.css";

const CommunityList = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch community projects
  const load = async () => {
    try {
      const response = await api.get("/community");
     
     setItems(response.data || [])
    } catch (err) {
      console.error("Failed to fetch community projects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="community-page">
      {/* Page header */}
      <div className="community-header">
        <h1>Community Projects</h1>
        {user && (
          <Link to="/community/create" className="create-btn">
            Create Project
          </Link>
        )}
      </div>

      {/* Projects list */}
      {loading ? (
        <p>Loading projects...</p>
      ) : items.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ul className="project-list">
          {items.map((project) => (
            <li key={project._id} className="project-item">
              <Link to={`/community/${project._id}`}>
                <h3>{project.title}</h3>
                <p>- {project.status}</p>
                <p>- Ward: {project.ward || "N/A"}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CommunityList;
