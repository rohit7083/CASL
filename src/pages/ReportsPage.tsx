import React from 'react';

export const ReportsPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Reports</h1>
      <p>This page requires 'read' permission on 'Reports'.</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>Available Reports</h3>
        <p>• Monthly Sales Report</p>
        <p>• User Activity Report</p>
        <p>• Performance Report</p>
        <p>• Financial Summary</p>
      </div>
    </div>
  );
};