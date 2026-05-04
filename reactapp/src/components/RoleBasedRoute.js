import React from 'react';
import { Navigate } from 'react-router-dom';

const RoleBasedRoute = ({ children, allowedRoles }) => {
    const userRole = localStorage.getItem('userRole');
    const token = localStorage.getItem('token');

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                flexDirection: 'column',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
            }}>
                <h1>🚫 Access Denied</h1>
                <p>You don't have permission to access this page.</p>
                <p>Required roles: {allowedRoles.join(', ')}</p>
                <p>Your role: {userRole}</p>
            </div>
        );
    }

    return children;
};

export default RoleBasedRoute;