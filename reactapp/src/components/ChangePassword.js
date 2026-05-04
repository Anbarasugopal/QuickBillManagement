import React, { useState } from 'react';
import { getCurrentUser } from '../utils/auth';
import axios from 'axios';

const ChangePassword = ({ onClose }) => {
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const currentUser = getCurrentUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (passwords.newPassword !== passwords.confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    
    if (passwords.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    try {
      // Get current password changes
      const passwordChanges = JSON.parse(localStorage.getItem('passwordChanges') || '{}');
      
      // Default passwords for demo users
      const defaultPasswords = {
        'admin': 'admin123',
        'manager': 'manager123',
        'employee': 'emp123',
        'viewer': 'view123'
      };
      
      // Get current password (either changed or default)
      const currentStoredPassword = passwordChanges[currentUser.username] || defaultPasswords[currentUser.username];
      
      // Check if current password matches
      if (currentStoredPassword !== passwords.currentPassword) {
        setError('Current password is incorrect');
        return;
      }
      
      // Update password
      passwordChanges[currentUser.username] = passwords.newPassword;
      localStorage.setItem('passwordChanges', JSON.stringify(passwordChanges));
      
      alert('Password changed successfully!');
      onClose();
    } catch (err) {
      setError('Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Change Password</h3>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="change-password-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label>Current Password</label>
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({...passwords, currentPassword: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>New Password</label>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Confirm New Password</label>
            <input
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
              required
            />
          </div>
          
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit" disabled={loading}>
              {loading ? 'Changing...' : 'Change Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;