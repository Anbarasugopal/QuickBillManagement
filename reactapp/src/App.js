import React, { useState, useEffect } from 'react';
import { getBills, getByCustomer, getSorted, addBill, deleteBill } from './services/api';
import './App.css';

const fmtMoney = (n) =>
  Number(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function App() {
  const [bills, setBills] = useState([]);
  const [formData, setFormData] = useState({
    customerName: '',
    billDate: '',
    amount: '',
    tax: '',
    discount: ''
  });
  const [searchCustomer, setSearchCustomer] = useState('');

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = async () => {
    try {
      const response = await getBills();
      setBills(response.data);
    } catch (error) {
      console.error('Error loading bills:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const billData = {
        ...formData,
        amount: parseFloat(formData.amount),
        tax: parseFloat(formData.tax),
        discount: parseFloat(formData.discount),
        total: parseFloat(formData.amount) + parseFloat(formData.tax) - parseFloat(formData.discount)
      };
      
      await addBill(billData);
      setFormData({
        customerName: '',
        billDate: '',
        amount: '',
        tax: '',
        discount: ''
      });
      loadBills();
    } catch (error) {
      console.error('Error adding bill:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      try {
        await deleteBill(id);
        loadBills();
      } catch (error) {
        console.error('Error deleting bill:', error);
      }
    }
  };

  const handleSearch = async () => {
    try {
      const response = await getByCustomer(searchCustomer);
      setBills(response.data);
    } catch (error) {
      console.error('Error searching bills:', error);
    }
  };

  const handleSort = async () => {
    try {
      const response = await getSorted();
      setBills(response.data);
    } catch (error) {
      console.error('Error sorting bills:', error);
    }
  };

  const handleReset = () => {
    setSearchCustomer('');
    loadBills();
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>QuickBill Management</h1>
      </header>

      <main>
        <section className="add-bill-form">
          <h2>Add New Bill</h2>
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
            <button type="submit">Add Bill</button>
          </form>
        </section>

        <section className="bill-controls">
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
        </section>

        <section className="bills-list">
          <h2>QuickBill — Bills</h2>
          {bills.length === 0 ? (
            <p>No bills found</p>
          ) : (
            <ul>
              {bills.map((bill) => (
                <li key={bill.id}>
                  <div className="bill-info">
                    <h3>{bill.customerName}</h3>
                    <p>Date: {bill.billDate}</p>
                    <p>Amount: {fmtMoney(bill.amount)}</p>
                    <p>Tax: {fmtMoney(bill.tax)}</p>
                    <p>Discount: {fmtMoney(bill.discount)}</p>
                    <p><strong>Total: {fmtMoney(bill.total || (bill.amount + bill.tax - bill.discount))}</strong></p>
                  </div>
                  <button onClick={() => handleDelete(bill.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
