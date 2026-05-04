import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLES, ROLE_PERMISSIONS } from '../utils/auth';
import { authAPI } from '../services/api';

const Login = () => {
  const [credentials, setCredentials] = useState({ 
    username: '', 
    password: '', 
    role: ROLES.ADMIN 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const roleOptions = [
    { value: ROLES.ADMIN, label: '👑 Admin', desc: 'Complete system access' },
    { value: ROLES.MANAGER, label: '👔 Manager', desc: 'Bills, Analytics, Reports' },
    { value: ROLES.EMPLOYEE, label: '👨💼 Employee', desc: 'Bills creation and viewing' },
    { value: ROLES.VIEWER, label: '👁️ Viewer', desc: 'View bills and analytics only' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (!credentials.username || !credentials.password) {
        setError('Please enter username and password');
        return;
      }

      // Check for password changes in localStorage
      const passwordChanges = JSON.parse(localStorage.getItem('passwordChanges') || '{}');
      
      // Demo mode - validate credentials with updated passwords
      const demoCredentials = {
        'admin': passwordChanges['admin'] || 'admin123',
        'manager': passwordChanges['manager'] || 'manager123',
        'employee': passwordChanges['employee'] || 'emp123',
        'viewer': passwordChanges['viewer'] || 'view123'
      };

      // Check created users from localStorage
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '[]');
      const foundUser = createdUsers.find(user => user.username === credentials.username && user.password === credentials.password);

      if (demoCredentials[credentials.username] && demoCredentials[credentials.username] === credentials.password) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('currentUser', JSON.stringify({
          username: credentials.username,
          role: credentials.username,
          name: credentials.username.charAt(0).toUpperCase() + credentials.username.slice(1),
          permissions: ROLE_PERMISSIONS[credentials.username]
        }));
        navigate('/dashboard');
      } else if (foundUser) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('currentUser', JSON.stringify({
          username: foundUser.username,
          role: foundUser.role,
          name: foundUser.name,
          permissions: ROLE_PERMISSIONS[foundUser.role]
        }));
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Use demo accounts or created user accounts.');
      }
      
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.code === 'ECONNREFUSED') {
        setError('Cannot connect to server. Please ensure backend is running.');
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>💼 QuickBill</h1>
          <p>Management System</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          


          <div className="form-group">
            <label>Select Role</label>
            <select 
              value={credentials.role} 
              onChange={(e) => setCredentials({...credentials, role: e.target.value})}
              className="form-select"
            >
              {roleOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <small className="form-help">
              {roleOptions.find(opt => opt.value === credentials.role)?.desc}
            </small>
          </div>

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={credentials.username}
              onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>
          
          <button type="submit" disabled={loading} className="login-btn">
            {loading ? 'Signing In...' : `Sign In as ${credentials.role.charAt(0).toUpperCase() + credentials.role.slice(1)}`}
          </button>
          
          <div className="demo-info">
            <h4>Initial Admin Access</h4>
            <p><strong>Username:</strong> admin</p>
            <p><strong>Password:</strong> admin123</p>
            <p>Use this account to create other users, then change the admin password.</p>
          </div>
          

        </form>
      </div>
    </div>
  );
};

export default Login;