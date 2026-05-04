import React, { useState } from 'react';
import { billsAPI } from '../services/api';
import { hasPermission, PERMISSIONS } from '../utils/auth';

const BillForm = ({ onBillAdded }) => {
  const [formData, setFormData] = useState({
    customerName: '',
    billDate: '',
    amount: '',
    tax: '',
    discount: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const billData = {
        ...formData,
        amount: parseFloat(formData.amount) || 0,
        tax: parseFloat(formData.tax) || 0,
        discount: parseFloat(formData.discount) || 0,
        total: (parseFloat(formData.amount) || 0) + (parseFloat(formData.tax) || 0) - (parseFloat(formData.discount) || 0)
      };
      
      await billsAPI.create(billData);
      setFormData({
        customerName: '',
        billDate: '',
        amount: '',
        tax: '',
        discount: ''
      });
      if (onBillAdded) onBillAdded();
    } catch (error) {
      console.error('Error adding bill:', error);
      if (error.response) {
        setError(`Server error: ${error.response.status} - ${error.response.data?.message || 'Unknown error'}`);
      } else if (error.request) {
        setError('Cannot connect to server. Please check if backend is running on port 9090.');
      } else {
        setError('Failed to add bill. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!hasPermission(PERMISSIONS.CREATE_BILLS)) {
    return null;
  }

  return (
    <section className="add-bill-form">
      <h2>Add New Bill</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleInputChange}
          required
        />
        <input
          type="date"
          name="billDate"
          value={formData.billDate}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          step="0.01"
          value={formData.amount}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="tax"
          placeholder="Tax"
          step="0.01"
          value={formData.tax}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="discount"
          placeholder="Discount"
          step="0.01"
          value={formData.discount}
          onChange={handleInputChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Bill'}
        </button>
      </form>
    </section>
  );
};

export default BillForm;