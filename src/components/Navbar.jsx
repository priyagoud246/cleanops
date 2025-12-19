

import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      {/* Left */}
      <div className="nav-left">
       <h1>CleanOps 🚛♻️</h1>
      </div>

      {/* Center */}
      <div className="nav-center">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/community">Community</NavLink>
        {/* citizen */}
        {user?.role === "citizen" && (
          <>
          <NavLink to = "/raise-request">Raise Request</NavLink>
          <NavLink to = "/my-requests">My Requests</NavLink>
          </>
        )}
        {/* operator */}
        {user?.role === "operator" && (
          <>
          <NavLink to = "/operator/assigned">Assigned</NavLink>
          </>
        )}
        {/* admin */}
        {(user?.role === "wardAdmin" || user?.role === "superAdmin") && (
          <>
            <NavLink to="/admin/dashboard">Dashboard</NavLink>
            <NavLink to="/admin/analytics">Analytics</NavLink>
            <NavLink to="/admin/operators">Operators</NavLink>
          </>
        )}
      </div>

      {/* Right */}
      <div className="nav-right">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <div className="user-info">
          <span>{user.name} ({user.role})</span>
          <button onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;