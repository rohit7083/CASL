import React from 'react';

export const AuditPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Audit Logs</h1>
      <p>This page requires 'read' permission on 'Audit'.</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>Recent Activity</h3>
        <p>• 2024-02-15 10:30 - User login: john.doe</p>
        <p>• 2024-02-15 10:25 - Settings updated by admin</p>
        <p>• 2024-02-15 10:20 - New user created: jane.smith</p>
        <p>• 2024-02-15 10:15 - Report generated: monthly_sales</p>
      </div>
    </div>
  );
};