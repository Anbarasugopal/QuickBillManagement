import React, { useState } from 'react';
import axios from 'axios';
import '../styles/App.css';

const InvoiceForm = ({ onClose, onSuccess }) => {
    const [invoice, setInvoice] = useState({
        customerName: '',
        billDate: new Date().toISOString().split('T')[0],
        amount: '',
        tax: '',
        discount: '',
        notes: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:9090/api/bills', {
                ...invoice,
                amount: parseFloat(invoice.amount),
                tax: parseFloat(invoice.tax) || 0,
                discount: parseFloat(invoice.discount) || 0
            });
            onSuccess && onSuccess(response.data);
            onClose && onClose();
        } catch (error) {
            console.error('Error creating invoice:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>📄 Create New Invoice</h2>
                    <button onClick={onClose} className="close-btn">✕</button>
                </div>
                <form onSubmit={handleSubmit} className="invoice-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Customer Name</label>
                            <input
                                type="text"
                                className="form-input"
                                value={invoice.customerName}
                                onChange={(e) => setInvoice({...invoice, customerName: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={invoice.billDate}
                                onChange={(e) => setInvoice({...invoice, billDate: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Amount</label>
                            <input
                                type="number"
                                step="0.01"
                                className="form-input"
                                value={invoice.amount}
                                onChange={(e) => setInvoice({...invoice, amount: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Tax</label>
                            <input
                                type="number"
                                step="0.01"
                                className="form-input"
                                value={invoice.tax}
                                onChange={(e) => setInvoice({...invoice, tax: e.target.value})}
                            />
                        </div>
                        <div className="form-group">
                            <label>Discount</label>
                            <input
                                type="number"
                                step="0.01"
                                className="form-input"
                                value={invoice.discount}
                                onChange={(e) => setInvoice({...invoice, discount: e.target.value})}
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Notes</label>
                        <textarea
                            className="form-input"
                            rows="3"
                            value={invoice.notes}
                            onChange={(e) => setInvoice({...invoice, notes: e.target.value})}
                            placeholder="Additional notes..."
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button" onClick={onClose} className="btn-secondary">
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? '⏳ Creating...' : '✅ Create Invoice'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InvoiceForm;