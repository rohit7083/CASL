import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();

  const handleLogin = (role: Role) => {
    login(role);
  };

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Login</h1>
      <p>Select a role to login:</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
        <button onClick={() => handleLogin('admin')} style={{ padding: '0.5rem 1rem' }}>
          Login as Admin
        </button>
        <button onClick={() => handleLogin('manager')} style={{ padding: '0.5rem 1rem' }}>
          Login as Manager
        </button>
        <button onClick={() => handleLogin('user')} style={{ padding: '0.5rem 1rem' }}>
          Login as User
        </button>
      </div>
    </div>
  );
};