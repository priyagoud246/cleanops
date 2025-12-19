


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "citizen",
    ward: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    setLoading(true);
    try {
      await register(form); 
      navigate("/");        
    } catch (err) {
      console.log("register error:", err.response?.data);
      setError(err.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="register-page">
      <div className="card">
        <h1>Create your account</h1>
        {error && <p className="error">{error}</p>}

        <form onSubmit={onSubmit}>
          <div className="name">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Your full name"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="email">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="Enter your email"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="password">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              placeholder="Minimum 6 characters"
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>

          <div className="phone">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="optional"
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>

          <div className="role">
            <label>Role</label>
            <select name="role" value={form.role} onChange={onChange}>
              <option>citizen</option>
              <option>operator</option>
              <option>wardAdmin</option>
              <option>superAdmin</option>
            </select>
          </div>

          <div className="ward">
            <label>Ward</label>
            <input
              type="text"
              name="ward"
              value={form.ward}
              onChange={onChange}
              placeholder="optional"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Registering…" : "Register"}
          </button>
        </form>
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
};

export default Register;