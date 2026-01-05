import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navigation: React.FC = () => {
  const { user, logout, ability } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', action: 'read' as const, subject: 'Dashboard' as const },
    { path: '/users', label: 'Users', action: 'manage' as const, subject: 'Users' as const },
    { path: '/reports', label: 'Reports', action: 'read' as const, subject: 'Reports' as const },
    { path: '/settings', label: 'Settings', action: 'manage' as const, subject: 'Settings' as const },
    { path: '/analytics', label: 'Analytics', action: 'read' as const, subject: 'Analytics' as const },
    { path: '/billing', label: 'Billing', action: 'manage' as const, subject: 'Billing' as const },
    { path: '/audit', label: 'Audit', action: 'read' as const, subject: 'Audit' as const },
    { path: '/support', label: 'Support', action: 'manage' as const, subject: 'Support' as const },
    { path: '/profile', label: 'Profile', action: 'read' as const, subject: 'Profile' as const },
    { path: '/admin', label: 'Admin', action: 'manage' as const, subject: 'Admin' as const },
  ];

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {navItems.map(item => 
            ability.can(item.action, item.subject) && (
              <Link key={item.path} to={item.path} style={{ textDecoration: 'none', color: 'blue' }}>
                {item.label}
              </Link>
            )
          )}
        </div>
        <div>
          <span>Welcome, {user?.name} ({user?.role})</span>
          <button onClick={logout} style={{ marginLeft: '1rem' }}>Logout</button>
        </div>
      </div>
    </nav>
  );
};