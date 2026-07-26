import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { adminLogin as apiLogin, adminSignup as apiSignup, getMe, type Admin } from '../services/adminService';

type AuthContextValue = {
  admin: Admin | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  signup: (name: string, email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('fixit_admin_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('fixit_admin_token');
    if (!saved) { setLoading(false); return; }
    getMe()
      .then((res) => setAdmin(res.admin))
      .catch(() => { localStorage.removeItem('fixit_admin_token'); setToken(null); })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await apiLogin(email, password);
      localStorage.setItem('fixit_admin_token', res.token);
      setToken(res.token);
      setAdmin(res.admin);
      return { error: null };
    } catch (e: any) {
      return { error: e.message || 'Login failed' };
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      const res = await apiSignup(name, email, password);
      localStorage.setItem('fixit_admin_token', res.token);
      setToken(res.token);
      setAdmin(res.admin);
      return { error: null };
    } catch (e: any) {
      return { error: e.message || 'Signup failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('fixit_admin_token');
    setToken(null);
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
