import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import BillForm from './BillForm';
import BillList from './BillList';
import Analytics from './Analytics';
import Reports from './Reports';
import Customers from './Customers';
import ChangePassword from './ChangePassword';
import UserManagement from './UserManagement';
import Products from './Products';
import ProductBilling from './ProductBilling';
import { getCurrentUser, hasPermission, PERMISSIONS } from '../utils/auth';

const Dashboard = () => {
  const navigate = useNavigate();
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showChangePassword, setShowChangePassword] = useState(false);
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const handleBillAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <>
            <Analytics />
            <BillForm onBillAdded={handleBillAdded} />
          </>
        );
      case 'bills':
        return <BillList refreshTrigger={refreshTrigger} />;
      case 'customers':
        return <Customers />;
      case 'analytics':
        return <Analytics />;
      case 'reports':
        return <Reports />;
      case 'users':
        return <UserManagement />;
      case 'products':
        return <Products />;
      case 'product-billing':
        return <ProductBilling />;
      default:
        return (
          <>
            <Analytics />
            <BillForm onBillAdded={handleBillAdded} />
          </>
        );
    }
  };

  return (
    <div className="dashboard">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <header className="dashboard-header">
          <h1>QuickBill Management System</h1>
          <div className="header-actions">
            <button onClick={() => setShowChangePassword(true)} className="change-password-btn">
              🔑 Change Password
            </button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </header>
        <main className="dashboard-content">
          {renderContent()}
        </main>
        {showChangePassword && (
          <ChangePassword onClose={() => setShowChangePassword(false)} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;