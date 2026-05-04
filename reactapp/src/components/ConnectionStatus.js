import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ConnectionStatus = () => {
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState('');

  useEffect(() => {
    checkConnection();
    const interval = setInterval(checkConnection, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const checkConnection = async () => {
    try {
      const response = await axios.get('http://localhost:9090/api/health');
      if (response.data.status === 'UP') {
        setStatus('connected');
        setError('');
      } else {
        setStatus('disconnected');
        setError('Backend unhealthy');
      }
    } catch (err) {
      setStatus('disconnected');
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        setError('Backend server not running on port 9090');
      } else {
        setError('Connection error: ' + (err.response?.status || err.message));
      }
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return '#10b981';
      case 'disconnected': return '#ef4444';
      default: return '#f59e0b';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connected': return '🟢 Backend Connected';
      case 'disconnected': return '🔴 Backend Disconnected';
      default: return '🟡 Checking Connection...';
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: 'white',
      padding: '8px 12px',
      borderRadius: '6px',
      border: `2px solid ${getStatusColor()}`,
      fontSize: '12px',
      fontWeight: '600',
      zIndex: 1000,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ color: getStatusColor() }}>
        {getStatusText()}
      </div>
      {error && (
        <div style={{ color: '#ef4444', fontSize: '10px', marginTop: '4px' }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;