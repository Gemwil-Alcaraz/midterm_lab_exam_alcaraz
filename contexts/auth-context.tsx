import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AuthUser = {
  name: string;
  email: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  user: AuthUser;
  login: () => void;
  logout: () => void;
};

const DEFAULT_USER: AuthUser = {
  name: 'Jason C. Magsino',
  email: 'jason.magsino@g.batstate-u.edu.ph',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Simulated (local, in-memory) authentication state - no backend involved.
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user] = useState<AuthUser>(DEFAULT_USER);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
