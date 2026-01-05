import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Actions, Subjects } from '../utils/abilities';

interface ProtectedRouteProps {
  children: React.ReactNode;
  action: Actions;
  subject: Subjects;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, action, subject }) => {
  const { isAuthenticated, ability } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!ability.can(action, subject)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};