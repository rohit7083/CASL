import React from 'react';

export const AdminPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Admin Panel</h1>
      <p>This page requires 'manage' permission on 'Admin'. Only admins can access this page.</p>
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
          <h3>System Administration</h3>
          <p>• Database Status: Online</p>
          <p>• Server Load: 45%</p>
          <p>• Active Users: 234</p>
        </div>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>System Maintenance</button>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>Backup Database</button>
        <button style={{ padding: '0.5rem 1rem' }}>View Logs</button>
      </div>
    </div>
  );
};