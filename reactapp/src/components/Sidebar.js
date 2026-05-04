import React from 'react';
import { getCurrentUser, hasPermission, PERMISSIONS } from '../utils/auth';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const user = getCurrentUser();
  
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠', permission: null },
    { id: 'bills', label: 'Bills', icon: '📄', permission: PERMISSIONS.VIEW_BILLS },
    { id: 'products', label: 'Products', icon: '📦', permission: PERMISSIONS.VIEW_BILLS },
    { id: 'product-billing', label: 'Product Billing', icon: '🧾', permission: PERMISSIONS.CREATE_BILLS },
    { id: 'customers', label: 'Customers', icon: '👥', permission: PERMISSIONS.VIEW_CUSTOMERS },
    { id: 'analytics', label: 'Analytics', icon: '📊', permission: PERMISSIONS.VIEW_ANALYTICS },
    { id: 'reports', label: 'Reports', icon: '📋', permission: PERMISSIONS.VIEW_REPORTS },
    { id: 'users', label: 'User Management', icon: '👤', permission: PERMISSIONS.VIEW_ANALYTICS, adminOnly: true }
  ];
  
  const visibleMenuItems = menuItems.filter(item => {
    if (item.adminOnly && user?.role !== 'admin') return false;
    return !item.permission || hasPermission(item.permission);
  });

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>⚡ QuickBill</h2>
      </div>
      
      <nav className="sidebar-nav">
        {visibleMenuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{user?.name?.charAt(0) || 'U'}</div>
          <div className="user-details">
            <p>{user?.name || 'User'}</p>
            <small>{user?.role?.toUpperCase() || 'ROLE'}</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;