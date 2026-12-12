import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiRequest, getAuthToken, setAuthToken, getStoredUser, setStoredUser } from './api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      apiRequest('/users/me')
        .then((res) => {
          if (res.data) {
            setUser(res.data);
            setStoredUser(res.data);
          }
        })
        .catch(() => {
          setAuthToken(null);
          setStoredUser(null);
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (identifier, password, adminOnly = false) => {
    const res = await apiRequest(adminOnly ? '/auth/admin/login' : '/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password })
    });

    if (res.data && res.data.accessToken) {
      setAuthToken(res.data.accessToken);
      setUser(res.data.user);
      setStoredUser(res.data.user);
    }
    return res.data.user;
  };

  const register = async (payload) => {
    const res = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    if (res.data && res.data.accessToken) {
      setAuthToken(res.data.accessToken);
      setUser(res.data.user);
      setStoredUser(res.data.user);
    }
    return res.data.user;
  };

  const logout = async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch (e) {
      // Ignore network errors on logout
    }
    setAuthToken(null);
    setStoredUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
