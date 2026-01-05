import React from 'react';

export const UsersPage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Users Management</h1>
      <p>This page requires 'manage' permission on 'Users'.</p>
      <div style={{ marginTop: '1rem' }}>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>Add User</button>
        <button style={{ marginRight: '1rem', padding: '0.5rem 1rem' }}>Edit User</button>
        <button style={{ padding: '0.5rem 1rem' }}>Delete User</button>
      </div>
      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f5f5f5' }}>
        <h3>User List</h3>
        <p>• John Doe (Admin)</p>
        <p>• Jane Smith (Manager)</p>
        <p>• Bob Johnson (User)</p>
      </div>
    </div>
  );
};