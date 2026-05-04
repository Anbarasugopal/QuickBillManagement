import React, { useState, useEffect } from 'react';
import { billsAPI } from '../services/api';
import { hasPermission, PERMISSIONS } from '../utils/auth';

const fmtMoney = (n) =>
  Number(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const BillList = ({ refreshTrigger }) => {
  const [bills, setBills] = useState([]);
  const [searchCustomer, setSearchCustomer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBills();
  }, [refreshTrigger]);

  const loadBills = () => {
    setLoading(true);
    setError('');
    try {
      const savedBills = JSON.parse(localStorage.getItem('bills') || '[]');
      setBills(savedBills);
    } catch (error) {
      setError('Failed to load bills');
      console.error('Error loading bills:', error);
      setBills([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      try {
        const savedBills = JSON.parse(localStorage.getItem('bills') || '[]');
        const updatedBills = savedBills.filter(bill => bill.id !== id);
        localStorage.setItem('bills', JSON.stringify(updatedBills));
        loadBills();
      } catch (error) {
        console.error('Error deleting bill:', error);
      }
    }
  };

  const handleSearch = () => {
    if (!searchCustomer.trim()) return;
    setLoading(true);
    setError('');
    try {
      const savedBills = JSON.parse(localStorage.getItem('bills') || '[]');
      const filteredBills = savedBills.filter(bill => 
        bill.customerName.toLowerCase().includes(searchCustomer.toLowerCase())
      );
      setBills(filteredBills);
    } catch (error) {
      setError('Failed to search bills');
      console.error('Error searching bills:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = () => {
    setLoading(true);
    setError('');
    try {
      const savedBills = JSON.parse(localStorage.getItem('bills') || '[]');
      const sortedBills = [...savedBills].sort((a, b) => new Date(b.date) - new Date(a.date));
      setBills(sortedBills);
    } catch (error) {
      setError('Failed to sort bills');
      console.error('Error sorting bills:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSearchCustomer('');
    loadBills();
  };

  return (
    <section className="bills-section">
      <div className="bill-controls">
        <div className="search-controls">
          <input
            type="text"
            placeholder="Filter by customer..."
            value={searchCustomer}
            onChange={(e) => setSearchCustomer(e.target.value)}
          />
          <button onClick={handleSearch}>Search</button>
          <button onClick={handleReset}>Reset</button>
        </div>
        <button onClick={handleSort}>Sort by Date</button>
      </div>

      <div className="bills-list">
        <h2>Bills</h2>
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <p>Loading...</p>
        ) : bills.length === 0 ? (
          <p>No bills found</p>
        ) : (
          <ul>
            {bills.map((bill) => (
              <li key={bill.id} style={{
                background: 'white',
                padding: '20px',
                marginBottom: '15px',
                borderRadius: '8px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
              }}>
                <div className="bill-info">
                  <h3 style={{ color: '#667eea', marginBottom: '10px' }}>{bill.customerName}</h3>
                  <p><strong>Date:</strong> {bill.date}</p>
                  <p><strong>Bill ID:</strong> #{bill.id}</p>
                  
                  {bill.items && bill.items.length > 0 && (
                    <div style={{ marginTop: '15px' }}>
                      <h4 style={{ color: '#374151', marginBottom: '10px' }}>Products Purchased:</h4>
                      <div style={{ background: '#f9fafb', padding: '10px', borderRadius: '5px' }}>
                        {bill.items.map((item, index) => (
                          <div key={index} style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            padding: '5px 0',
                            borderBottom: index < bill.items.length - 1 ? '1px solid #e5e7eb' : 'none'
                          }}>
                            <span>{item.name} x {item.quantity}</span>
                            <span>${item.total.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <p style={{ marginTop: '15px', fontSize: '18px', fontWeight: 'bold', color: '#059669' }}>
                    Total: ₹{bill.total.toFixed(2)}
                  </p>
                  <span style={{
                    background: bill.status === 'Paid' ? '#d1fae5' : '#fef3c7',
                    color: bill.status === 'Paid' ? '#065f46' : '#92400e',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {bill.status}
                  </span>
                </div>
                {hasPermission(PERMISSIONS.DELETE_BILLS) && (
                  <button 
                    onClick={() => handleDelete(bill.id)}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginTop: '10px'
                    }}
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default BillList;