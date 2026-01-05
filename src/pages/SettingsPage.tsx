import React from 'react';

export const SettingsPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Settings</h1>
      <p>This page requires 'manage' permission on 'Settings'.</p>
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
          <h3>System Settings</h3>
          <label>
            <input type="checkbox" /> Enable notifications
          </label>
          <br />
          <label>
            <input type="checkbox" /> Auto-backup
          </label>
        </div>
        <button style={{ padding: '0.5rem 1rem' }}>Save Settings</button>
      </div>
    </div>
  );
};