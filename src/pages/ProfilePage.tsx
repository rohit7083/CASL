import React from 'react';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Profile</h1>
      <p>This page requires 'read' permission on 'Profile'.</p>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>User Information</h3>
        <p>• Name: {user?.name}</p>
        <p>• Role: {user?.role}</p>
        <p>• ID: {user?.id}</p>
        <p>• Email: {user?.name.toLowerCase().replace(' ', '.')}@company.com</p>
      </div>
      <button style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>Edit Profile</button>
    </div>
  );
};