import React from 'react';
import { BrowserRouter, useRoutes, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navigation } from './components/Navigation';

// Pages
import { LoginPage } from './pages/LoginPage';
import { UnauthorizedPage } from './pages/UnauthorizedPage';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { BillingPage } from './pages/BillingPage';
import { AuditPage } from './pages/AuditPage';
import { SupportPage } from './pages/SupportPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const routes = useRoutes([
    {
      path: '/login',
      element: isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />,
    },
    {
      path: '/unauthorized',
      element: <UnauthorizedPage />,
    },
    {
      path: '/dashboard',
      element: (
        <ProtectedRoute action="read" subject="Dashboard">
          <DashboardPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/users',
      element: (
        <ProtectedRoute action="manage" subject="Users">
          <UsersPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/reports',
      element: (
        <ProtectedRoute action="read" subject="Reports">
          <ReportsPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/settings',
      element: (
        <ProtectedRoute action="manage" subject="Settings">
          <SettingsPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/analytics',
      element: (
        <ProtectedRoute action="read" subject="Analytics">
          <AnalyticsPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/billing',
      element: (
        <ProtectedRoute action="manage" subject="Billing">
          <BillingPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/audit',
      element: (
        <ProtectedRoute action="read" subject="Audit">
          <AuditPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/support',
      element: (
        <ProtectedRoute action="manage" subject="Support">
          <SupportPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/profile',
      element: (
        <ProtectedRoute action="read" subject="Profile">
          <ProfilePage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/admin',
      element: (
        <ProtectedRoute action="manage" subject="Admin">
          <AdminPage />
        </ProtectedRoute>
      ),
    },
    {
      path: '/',
      element: <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />,
    },
    {
      path: '*',
      element: <Navigate to="/unauthorized" replace />,
    },
  ]);

  return (
    <div>
      {isAuthenticated && <Navigation />}
      {routes}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;