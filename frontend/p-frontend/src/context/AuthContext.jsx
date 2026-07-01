import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/portfolio';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMe = useCallback(async () => {
    try {
      const { data } = await authService.me();
      setAdmin(data.data);
    } catch {
      setAdmin(null);
      localStorage.removeItem('access_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
  }, [fetchMe]);

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    const token = data.data?.accessToken;
    if (token) localStorage.setItem('access_token', token);
    setAdmin(data.data?.admin);
    return data;
  };

  const logout = async () => {
    await authService.logout().catch(() => {});
    localStorage.removeItem('access_token');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, isAuthenticated: !!admin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
