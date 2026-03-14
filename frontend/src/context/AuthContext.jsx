import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loginRequest, meRequest, registerRequest } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const token = localStorage.getItem("todo_token");
        if (!token) {
          return;
        }
        const response = await meRequest();
        setUser(response.user);
      } catch (_error) {
        localStorage.removeItem("todo_token");
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, []);

  const login = async (form) => {
    const response = await loginRequest(form);
    localStorage.setItem("todo_token", response.token);
    setUser(response.user);
  };

  const register = async (form) => {
    const response = await registerRequest(form);
    localStorage.setItem("todo_token", response.token);
    setUser(response.user);
  };

  const logout = () => {
    localStorage.removeItem("todo_token");
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
