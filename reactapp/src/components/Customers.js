import React, { useState, useEffect } from 'react';
import { getBills } from '../services/api';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = () => {
    try {
      const bills = JSON.parse(localStorage.getItem('bills') || '[]');
      
      const customerMap = {};
      bills.forEach(bill => {
        if (!customerMap[bill.customerName]) {
          customerMap[bill.customerName] = {
            name: bill.customerName,
            totalBills: 0,
            totalSpent: 0,
            lastBillDate: bill.date,
            avgBillAmount: 0
          };
        }
        
        customerMap[bill.customerName].totalBills += 1;
        customerMap[bill.customerName].totalSpent += bill.total || 0;
        
        if (new Date(bill.date) > new Date(customerMap[bill.customerName].lastBillDate)) {
          customerMap[bill.customerName].lastBillDate = bill.date;
        }
      });

      Object.values(customerMap).forEach(customer => {
        customer.avgBillAmount = customer.totalSpent / customer.totalBills;
      });

      setCustomers(Object.values(customerMap).sort((a, b) => b.totalSpent - a.totalSpent));
    } catch (error) {
      console.error('Error loading customers:', error);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="customers-container">
      <div className="customers-header">
        <h2>👥 Customer Management</h2>
        <div className="customer-search">
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="customers-grid">
        {filteredCustomers.map((customer, index) => (
          <div key={index} className="customer-card">
            <div className="customer-avatar">
              {customer.name.charAt(0).toUpperCase()}
            </div>
            <div className="customer-info">
              <h3>{customer.name}</h3>
              <div className="customer-stats">
                <div className="stat">
                  <span className="stat-label">Total Bills:</span>
                  <span className="stat-value">{customer.totalBills}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Total Spent:</span>
                  <span className="stat-value">₹{customer.totalSpent.toFixed(2)}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Avg Bill:</span>
                  <span className="stat-value">₹{customer.avgBillAmount.toFixed(2)}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Last Bill:</span>
                  <span className="stat-value">{customer.lastBillDate}</span>
                </div>
              </div>
              <div className="customer-tier">
                {customer.totalSpent > 50000 ? '🏆 VIP' : 
                 customer.totalSpent > 20000 ? '⭐ Premium' : '👤 Regular'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="no-customers">
          <p>No customers found</p>
        </div>
      )}
    </div>
  );
};

export default Customers;