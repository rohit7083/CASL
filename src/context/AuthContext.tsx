import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, AuthState, Role } from '../types';
import { defineAbilityFor, AppAbility } from '../utils/abilities';

interface AuthContextType extends AuthState {
  login: (role: Role) => void;
  logout: () => void;
  ability: AppAbility;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  const ability = authState.user ? defineAbilityFor(authState.user.role) : defineAbilityFor('user');

  const login = (role: Role) => {
    const user: User = {
      id: '1',
      name: `${role.charAt(0).toUpperCase() + role.slice(1)} User`,
      role,
    };
    setAuthState({ user, isAuthenticated: true });
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout, ability }}>
      {children}
    </AuthContext.Provider>
  );
};