import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const { data } = await api.get('/auth/me');
      setUser(data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
    
    // Listen for storage events (logout from other tabs)
    const handleStorageChange = (e) => {
      if (e.key === 'authStatus' && e.newValue === 'logged_out') {
        setUser(null);
      }
    };
    
    // Check auth periodically to sync across tabs if cookie gets deleted
    const interval = setInterval(() => {
      api.get('/auth/me').then(res => {
         if (!user && res.data) setUser(res.data);
      }).catch(() => {
         if (user) setUser(null);
      });
    }, 1500);

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [user]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
    localStorage.setItem('authStatus', 'logged_in'); // Trigger cross-tab sync
  };

  const signup = async (username, email, password) => {
    const { data } = await api.post('/auth/signup', { username, email, password });
    setUser(data);
    localStorage.setItem('authStatus', 'logged_in');
  };

  const googleLoginAuth = async (credential, isLogin = false) => {
    const { data } = await api.post('/auth/google-login', { credential, isLogin });
    setUser(data);
    localStorage.setItem('authStatus', 'logged_in');
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
    localStorage.setItem('authStatus', 'logged_out'); // Trigger cross-tab sync
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, googleLoginAuth }}>
      {children}
    </AuthContext.Provider>
  );
};
