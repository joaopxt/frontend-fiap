import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { AuthUser } from '../services/types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: AuthUser | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('techblog_token');
    const storedUser = localStorage.getItem('techblog_user');
    if (token) {
      setIsAuthenticated(true);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          // ignore malformed stored user
        }
      }
    }
  }, []);

  const login = (token: string, loggedUser: AuthUser) => {
    localStorage.setItem('techblog_token', token);
    localStorage.setItem('techblog_user', JSON.stringify(loggedUser));
    setIsAuthenticated(true);
    setUser(loggedUser);
  };

  const logout = () => {
    localStorage.removeItem('techblog_token');
    localStorage.removeItem('techblog_user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
