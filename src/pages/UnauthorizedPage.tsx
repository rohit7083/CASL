import React from 'react';
import { Link } from 'react-router-dom';

export const UnauthorizedPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Access Denied</h1>
      <p>You don't have permission to access this page.</p>
      <Link to="/dashboard" style={{ color: 'blue', textDecoration: 'none' }}>
        Go to Dashboard
      </Link>
    </div>
  );
};