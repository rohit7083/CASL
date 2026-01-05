import React from 'react';

export const SupportPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Support</h1>
      <p>This page requires 'manage' permission on 'Support'.</p>
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
          <h3>Support Tickets</h3>
          <p>• #001 - Login issues (Open)</p>
          <p>• #002 - Feature request (In Progress)</p>
          <p>• #003 - Bug report (Resolved)</p>
        </div>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>Create Ticket</button>
        <button style={{ padding: '0.5rem 1rem' }}>Manage Tickets</button>
      </div>
    </div>
  );
};