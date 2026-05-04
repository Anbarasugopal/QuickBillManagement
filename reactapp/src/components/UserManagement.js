import React, { useState, useEffect } from 'react';
import { hasPermission, PERMISSIONS } from '../utils/auth';
import axios from 'axios';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    password: '',
    role: 'EMPLOYEE',
    name: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '[]');
    const demoUsers = [
      { username: 'admin', name: 'Administrator', role: 'admin', createdAt: new Date().toISOString() },
      { username: 'manager', name: 'Manager', role: 'manager', createdAt: new Date().toISOString() },
      { username: 'employee', name: 'Employee', role: 'employee', createdAt: new Date().toISOString() },
      { username: 'viewer', name: 'Viewer', role: 'viewer', createdAt: new Date().toISOString() }
    ];
    setUsers([...demoUsers, ...createdUsers]);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '[]');
      
      if (createdUsers.find(user => user.username === newUser.username)) {
        setError('Username already exists');
        return;
      }
      
      const userToAdd = {
        ...newUser,
        createdAt: new Date().toISOString()
      };
      
      createdUsers.push(userToAdd);
      localStorage.setItem('createdUsers', JSON.stringify(createdUsers));
      
      setNewUser({ username: '', password: '', role: 'EMPLOYEE', name: '' });
      setShowCreateForm(false);
      loadUsers();
      alert('User created successfully!');
    } catch (err) {
      setError('Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = (username) => {
    if (window.confirm(`Are you sure you want to delete user: ${username}?`)) {
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '[]');
      const updatedUsers = createdUsers.filter(user => user.username !== username);
      localStorage.setItem('createdUsers', JSON.stringify(updatedUsers));
      loadUsers();
      alert('User deleted successfully!');
    }
  };

  if (!hasPermission(PERMISSIONS.VIEW_ANALYTICS)) {
    return <div>Access denied. Admin only.</div>;
  }

  return (
    <div className="user-management-container">
      <div className="user-management-header">
        <h2>👥 User Management</h2>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="create-user-btn"
        >
          + Create User
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="users-grid">
        {users.map(user => (
          <div key={user.username} className="user-card">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Role:</strong> {user.role}</p>
              <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
            </div>
            {!['admin', 'manager', 'employee', 'viewer'].includes(user.username) && (
              <button 
                onClick={() => handleDeleteUser(user.username)}
                className="delete-user-btn"
                style={{
                  background: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginTop: '10px'
                }}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {showCreateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create New User</h3>
              <button onClick={() => setShowCreateForm(false)} className="close-btn">×</button>
            </div>
            
            <form onSubmit={handleCreateUser} className="create-user-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                >
                  <option value="ADMIN">Admin</option>
                  <option value="MANAGER">Manager</option>
                  <option value="EMPLOYEE">Employee</option>
                  <option value="VIEWER">Viewer</option>
                </select>
              </div>
              
              <div className="modal-actions">
                <button type="button" onClick={() => setShowCreateForm(false)}>Cancel</button>
                <button type="submit" disabled={loading}>
                  {loading ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;