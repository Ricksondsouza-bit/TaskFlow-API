import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginUser, registerUser } from '../services/api.js';

const AuthContext = createContext(null);

const getStoredUser = () => {
  const storedUser = localStorage.getItem('taskflow_user');

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch (_error) {
    localStorage.removeItem('taskflow_user');
    localStorage.removeItem('taskflow_token');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem('taskflow_token'));
  const [loading, setLoading] = useState(true);

  const persistSession = (authData) => {
    const sessionToken = authData.token;
    const sessionUser = authData.user;

    if (!sessionToken || !sessionUser) {
      throw new Error('Invalid authentication response from server');
    }

    localStorage.setItem('taskflow_token', sessionToken);
    localStorage.setItem('taskflow_user', JSON.stringify(sessionUser));
    setToken(sessionToken);
    setUser(sessionUser);
  };

  const clearSession = () => {
    localStorage.removeItem('taskflow_token');
    localStorage.removeItem('taskflow_user');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  const register = async (payload) => {
    const response = await registerUser(payload);
    persistSession(response.data);
    return response;
  };

  const login = async (payload) => {
    const response = await loginUser(payload);
    persistSession(response.data);
    return response;
  };

  const logout = () => {
    clearSession();
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token),
      register,
      login,
      logout
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
