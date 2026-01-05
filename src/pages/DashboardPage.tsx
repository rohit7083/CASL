import React from 'react';

export const DashboardPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome to the dashboard. This page requires 'read' permission on 'Dashboard'.</p>
      <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>Dashboard Stats</h3>
        <p>• Total Users: 1,234</p>
        <p>• Active Sessions: 89</p>
        <p>• Revenue: $45,678</p>
      </div>
    </div>
  );
};