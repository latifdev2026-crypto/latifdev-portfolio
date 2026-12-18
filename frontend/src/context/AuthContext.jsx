
import {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Centralized authentication cleanup.
  const clearAuth = useCallback(() => {
    localStorage.removeItem("jsonwebtoken");

    delete api.defaults.headers.common.Authorization;

    setUser(null);
  }, []);

  // Restore authenticated user on application startup.
  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem("jsonwebtoken");

      if (!token) {
        setLoading(false);
        return;
      }

      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      try {
        const response = await api.get("/user/me");

        setUser(response.data.data);
      } catch (error) {
        const status = error.response?.status;

        if (status === 401 || status === 404) {
          clearAuth();
        }

        console.error("Fetch user error:", error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [clearAuth]);

  // Login
  const login = async (email, password) => {
    const response = await api.post("/user/login", {
      email,
      password,
    });

    const { token, user } = response.data.data;

    if (!token || !user) {
      throw new Error("Invalid login response.");
    }

    localStorage.setItem("jsonwebtoken", token);

    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    setUser(user);

    return user;
  };

  // Register
  const register = async (userData) => {
    const response = await api.post("/user/register", userData);

    const { token, user } = response.data.data;

    if (!token || !user) {
      throw new Error("Invalid registration response.");
    }

    localStorage.setItem("jsonwebtoken", token);

    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    setUser(user);

    return user;
  };

  // Logout
  const logout = () => {
    clearAuth();
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
