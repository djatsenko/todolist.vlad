import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getStoredToken, TOKEN_STORAGE_KEY } from "../../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getStoredToken());

  useEffect(() => {
    const syncToken = () => setToken(getStoredToken());
    window.addEventListener("storage", syncToken);
    return () => window.removeEventListener("storage", syncToken);
  }, []);

  const login = (accessToken) => {
    localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
    setToken(accessToken);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken("");
  };

  const value = useMemo(
    () => ({ token, setToken, login, logout }),
    [token]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
