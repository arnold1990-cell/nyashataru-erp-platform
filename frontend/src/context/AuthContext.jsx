import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("nyashataru_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("nyashataru_user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = (authResponse) => {
    localStorage.setItem("nyashataru_token", authResponse.token);
    localStorage.setItem("nyashataru_user", JSON.stringify(authResponse));
    setToken(authResponse.token);
    setUser(authResponse);
  };

  const logout = () => {
    localStorage.removeItem("nyashataru_token");
    localStorage.removeItem("nyashataru_user");
    setToken(null);
    setUser(null);
  };

  const hasRole = (role) => user?.roles?.includes(role);

  const isAuthenticated = Boolean(token && user);
  const value = useMemo(() => ({ token, user, login, logout, hasRole, isAuthenticated }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
