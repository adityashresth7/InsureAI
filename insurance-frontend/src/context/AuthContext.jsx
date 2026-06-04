import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const decodeToken = (token) => {
  if (!token || typeof token !== "string") return null;
  try {
    const parts = token.split(".");
    if (parts.length < 2) return null;
    let base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    const json = atob(base64);
    return JSON.parse(json);
  } catch {
    return null;
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Axios instance
  const api = axios.create({
    baseURL: "http://localhost:8080",
  });

  // ✅ Interceptor: auto logout on token expiry
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (
        error.response &&
        (error.response.status === 401 || error.response.status === 403)
      ) {
        toast.error("Session expired. Please log in again.");
        logout();
      }
      return Promise.reject(error);
    }
  );

  // ✅ Load token once on app start
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = decodeToken(token);

      // If decoded but expired → remove token
      if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
        localStorage.removeItem("token");
        setUser(null);
      } else if (decoded) {
        setUser({
          username: decoded.sub ?? decoded.username ?? "User",
          role:
            decoded.role ?? decoded.roles ?? decoded.authorities ?? "CUSTOMER",
          token,
        });
      } else {
        localStorage.removeItem("token");
      }
    }
    setLoading(false); // ✅ Always stop loading (even if no token)
  }, []);

  // ✅ Login
  const login = (token) => {
    if (!token) return false;
    localStorage.setItem("token", token);
    const decoded = decodeToken(token);
    if (decoded) {
      setUser({
        username: decoded.sub ?? decoded.username ?? "User",
        role:
          decoded.role ?? decoded.roles ?? decoded.authorities ?? "CUSTOMER",
        token,
      });
      return true;
    }
    return false;
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setLoading(false); // ✅ Prevent stuck loading
    window.location.href = "/login"; // Redirect to login
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, api }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
