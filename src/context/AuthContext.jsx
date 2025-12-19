
import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

 const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // restore on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // login (uses your default backend route)
  const login = async (email, password) => {
  // this hits backend: POST /auth/login
  const data = await api.post("/auth/login", { email, password });

  // store token if backend sends one
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  // backend likely sends { user }
  const userData = data.user || null;
  if (userData) {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  return userData;
};


 const register = async (form) => {
  const data = await api.post("/auth/register", form);

  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  const userData = data.user || null;
  if (userData) {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  return userData;
};



  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);