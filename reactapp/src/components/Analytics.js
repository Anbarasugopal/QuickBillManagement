import React, { useState, useEffect } from 'react';
import { getBills } from '../services/api';

const Analytics = () => {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalBills: 0,
    avgBillAmount: 0,
    topCustomer: '',
    monthlyGrowth: 0
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = () => {
    try {
      const bills = JSON.parse(localStorage.getItem('bills') || '[]');
      
      const totalRevenue = bills.reduce((sum, bill) => sum + (bill.total || 0), 0);
      const totalBills = bills.length;
      const avgBillAmount = totalBills > 0 ? totalRevenue / totalBills : 0;
      
      const customerCounts = {};
      bills.forEach(bill => {
        customerCounts[bill.customerName] = (customerCounts[bill.customerName] || 0) + 1;
      });
      
      const topCustomer = Object.keys(customerCounts).reduce((a, b) => 
        customerCounts[a] > customerCounts[b] ? a : b, '');

      setStats({
        totalRevenue,
        totalBills,
        avgBillAmount,
        topCustomer,
        monthlyGrowth: 12.5 // Mock data
      });
    } catch (error) {
      console.error('Error loading analytics:', error);
    }
  };

  return (
    <div className="analytics-container">
      <h2>📊 Business Analytics</h2>
      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>₹{stats.totalRevenue.toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        
        <div className="stat-card bills">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>{stats.totalBills}</h3>
            <p>Total Bills</p>
          </div>
        </div>
        
        <div className="stat-card average">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>₹{stats.avgBillAmount.toFixed(2)}</h3>
            <p>Average Bill</p>
          </div>
        </div>
        
        <div className="stat-card customer">
          <div className="stat-icon">👑</div>
          <div className="stat-content">
            <h3>{stats.topCustomer || 'N/A'}</h3>
            <p>Top Customer</p>
          </div>
        </div>
        
        <div className="stat-card growth">
          <div className="stat-icon">🚀</div>
          <div className="stat-content">
            <h3>+{stats.monthlyGrowth}%</h3>
            <p>Monthly Growth</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;