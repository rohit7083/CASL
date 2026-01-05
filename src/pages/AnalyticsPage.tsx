import React from 'react';

export const AnalyticsPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Analytics</h1>
      <p>This page requires 'read' permission on 'Analytics'.</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>Analytics Overview</h3>
        <p>• Page Views: 15,432</p>
        <p>• Unique Visitors: 8,901</p>
        <p>• Bounce Rate: 23%</p>
        <p>• Conversion Rate: 4.2%</p>
      </div>
    </div>
  );
};