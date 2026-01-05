import React from 'react';

export const BillingPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Billing</h1>
      <p>This page requires 'manage' permission on 'Billing'.</p>
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
          <h3>Billing Information</h3>
          <p>• Current Plan: Premium</p>
          <p>• Monthly Cost: $99.99</p>
          <p>• Next Billing: March 15, 2024</p>
        </div>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>Update Payment</button>
        <button style={{ padding: '0.5rem 1rem' }}>Change Plan</button>
      </div>
    </div>
  );
};