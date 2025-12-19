

import React from "react";
import { useAuth } from "../context/AuthContext";
import "./Home.css";
import { FiPlusCircle, FiList, FiBarChart2 } from 'react-icons/fi';
import { Link } from "react-router-dom";

const Home = () => {
  const { user } = useAuth();
  const isCitizen = user?.role === "citizen";
  const isAdmin = user?.role === "wardAdmin" || user?.role === "superAdmin";
  const isOperator = user?.role === "operator";

  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero">
        <h1>Waste Management & Desludging</h1>
        <p>Report and track desludging services with ease. Make your ward cleaner.</p>
      </div>

      {/* Guest Cards */}
      {!user && (
        <div className="action-cards">
          <div className="card">
            <FiPlusCircle className="icon" />
            <h4>Raise Request</h4>
            <p>Submit a desludging request in under a minute.</p>
            <Link to="/login">
              <button>Submit Now</button>
            </Link>
          </div>
          <div className="card">
            <FiList className="icon" />
            <h4>My Requests</h4>
            <p>Track the status of your submitted requests.</p>
            <Link to="/login">
              <button>View Requests</button>
            </Link>

          </div>
        </div>
      )}
      {/* Logged-in Welcome */}
      {user && (
        <div className="welcome-card">
          <h2>
            Welcome back, {user.name}! ({user.role})
          </h2>
          <p>You're signed in and ready to go.</p>
        </div>
      )}

      {/* Citizen Quick Actions */}
      {isCitizen && (
        <div className="action-cards">
          <div className="card">
            <FiPlusCircle className="icon" />
            <h4>Raise Request</h4>
            <p>Submit a desludging request in under a minute.</p>
            <Link to="/raise-request">
              <button>Submit Now</button>
            </Link>
          </div>

          <div className="card">
            <FiList className="icon" />
            <h4>My Requests</h4>
            <p>Track the status of your submitted requests.</p>
            <Link to="/my-requests">
              <button>View Requests</button>
            </Link>
          </div>
        </div>
      )}

      {/* Admin Cards */}
      {isAdmin && (
        <div className="admin-cards">
          <div className="card">
            <FiBarChart2 className="icon" />
            <h4>Admin Dashboard</h4>
            <p>Manage assignments and view ward analytics</p>
            <Link to="/admin/dashboard">
              <button>Open Dashboard</button>
            </Link>
          </div>

          <div className="card">
            <FiBarChart2 className="icon" />
            <h4>Admin Analytics</h4>
            <p>Analyze performance and service data</p>
            <Link to="/admin/analytics">
              <button>Open Analytics</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
