import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "");
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole") || "");
  const [userStoreId, setUserStoreId] = useState(localStorage.getItem("userStoreId") || "");
  const [tempUserId, setTempUserId] = useState(localStorage.getItem("tempUserId") || null);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (userEmail) {
      localStorage.setItem("userEmail", userEmail);
    } else {
      localStorage.removeItem("userEmail");
    }
  }, [userEmail]);

  useEffect(() => {
    if (userRole) {
      localStorage.setItem("userRole", userRole);
    } else {
      localStorage.removeItem("userRole");
    }
  }, [userRole]);

  useEffect(() => {
    if (userStoreId) {
      localStorage.setItem("userStoreId", userStoreId);
    } else {
      localStorage.removeItem("userStoreId");
    }
  }, [userStoreId]);

  const login = ({ token: newToken, userEmail: email, userRole: role, userStoreId: storeId }) => {
    setToken(newToken);
    setUserEmail(email || "");
    setUserRole(role || "");
    setUserStoreId(storeId ? String(storeId) : "");
  };

  const logout = () => {
    setToken(null);
    setUserEmail("");
    setUserRole("");
    setUserStoreId("");
    setTempUserId(null);
  };

  const saveTempUserId = (userId) => {
    setTempUserId(userId);
  };

  const clearTempUserId = () => {
    setTempUserId(null);
  };

  const value = useMemo(
    () => ({
      token,
      userEmail,
      userRole,
      userStoreId,
      tempUserId,
      authLoading,
      setAuthLoading,
      isAuthenticated: Boolean(token),
      login,
      logout,
      saveTempUserId,
      clearTempUserId
    }),
    [token, userEmail, userRole, userStoreId, tempUserId, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
