import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getStoredToken, getStoredUser, setAuthData, clearAuthData, isTokenExpired } from '../utils/auth';

interface AuthContextType {
  user: any;
  login: (token: string, userData: any) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    if (token && !isTokenExpired(token)) {
      const storedUser = getStoredUser();
      setUser(storedUser);
    } else {
      clearAuthData();
    }
    setLoading(false);
  }, []);

  const login = (token: string, userData: any) => {
    setAuthData(token, userData);
    setUser(userData);
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};