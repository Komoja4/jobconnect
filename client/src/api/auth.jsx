import { createContext, useContext, useEffect, useState } from 'react';
import { request,setCsrfToken } from './http.js';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { request('/auth/me').then(data => { setUser(data.user); setCsrfToken(data.csrfToken); }).catch(() => setUser(null)).finally(() => setLoading(false)); }, []);
  const login = async (email, password) => { const data = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); setCsrfToken(data.csrfToken); setUser(data.user); return data.user; };
  const register = async values => { const data = await request('/auth/register', { method: 'POST', body: JSON.stringify(values) }); setCsrfToken(data.csrfToken); setUser(data.user); return data.user; };
  const logout = async () => { await request('/auth/logout', { method: 'POST' }).catch(() => {}); setCsrfToken(''); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
