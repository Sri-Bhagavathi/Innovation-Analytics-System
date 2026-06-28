import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("ias_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("ias_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("ias_user");
    }
  }, [user]);

  const adminLogin = async (email, password) => {
    const { data } = await api.post("/auth/admin/login", { email, password });
    localStorage.setItem("ias_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const adminSignup = async (payload) => {
    const { data } = await api.post("/auth/admin/signup", payload);
    localStorage.setItem("ias_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const studentLogin = async (email, password) => {
    const { data } = await api.post("/auth/student/login", { email, password });
    localStorage.setItem("ias_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const studentSignup = async (payload) => {
    const { data } = await api.post("/auth/student/signup", payload);
    localStorage.setItem("ias_token", data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("ias_token");
    localStorage.removeItem("ias_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, setLoading, adminLogin, adminSignup, studentLogin, studentSignup, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
