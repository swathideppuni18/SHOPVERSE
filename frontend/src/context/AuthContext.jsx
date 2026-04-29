import { createContext, useContext, useMemo, useState } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

const TOKEN_KEY = "token";
const LEGACY_TOKEN_KEY = "sales_savvy_token";
const USER_KEY = "sales_savvy_user";

const normalizeAuthPayload = (data) => {
  const user = data?.user || {
    id: data?.userId,
    name: data?.name,
    email: data?.email,
    role: data?.role,
  };

  return {
    token: data?.token,
    user,
  };
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || localStorage.getItem(LEGACY_TOKEN_KEY));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", payload);
      const normalized = normalizeAuthPayload(data);

      localStorage.setItem(TOKEN_KEY, normalized.token);
      localStorage.setItem(LEGACY_TOKEN_KEY, normalized.token);
      localStorage.setItem(
        USER_KEY,
        JSON.stringify(normalized.user)
      );
      setToken(normalized.token);
      setUser(normalized.user);
      return { success: true };
    } catch (error) {
      console.log("Login error response:", error.response?.data);
      const message = error.response?.data?.error || "Login failed";
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      const normalized = normalizeAuthPayload(data);

      localStorage.setItem(TOKEN_KEY, normalized.token);
      localStorage.setItem(LEGACY_TOKEN_KEY, normalized.token);
      localStorage.setItem(
        USER_KEY,
        JSON.stringify(normalized.user)
      );
      setToken(normalized.token);
      setUser(normalized.user);
      return { success: true };
    } catch (error) {
      console.log("Register error response:", error.response?.data);
      const message = error.response?.data?.error || "Registration failed";
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
