import React, { useState, useEffect } from 'react';
import { getBills } from '../services/api';

const Reports = () => {
  const [bills, setBills] = useState([]);
  const [reportType, setReportType] = useState('monthly');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const billsPerPage = 10;

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = () => {
    try {
      const bills = JSON.parse(localStorage.getItem('bills') || '[]');
      setBills(bills);
    } catch (error) {
      console.error('Error loading bills:', error);
    }
  };

  const generateReport = () => {
    const filteredBills = bills.filter(bill => {
      if (!dateRange.start || !dateRange.end) return true;
      const billDate = new Date(bill.date);
      const startDate = new Date(dateRange.start);
      const endDate = new Date(dateRange.end);
      return billDate >= startDate && billDate <= endDate;
    });

    return filteredBills;
  };

  const exportToPDF = () => {
    const reportData = generateReport();
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Customer,Date,Amount,Tax,Discount,Total\n"
      + reportData.map(bill => 
          `${bill.customerName},${bill.billDate},${bill.amount},${bill.tax},${bill.discount},${bill.total}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `quickbill_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const reportData = generateReport();
  const totalRevenue = reportData.reduce((sum, bill) => sum + (bill.total || 0), 0);

  return (
    <div className="reports-container">
      <div className="reports-header">
        <h2>📋 Reports & Analytics</h2>
        <button onClick={exportToPDF} className="export-btn">
          📥 Export CSV
        </button>
      </div>

      <div className="report-filters">
        <select 
          value={reportType} 
          onChange={(e) => setReportType(e.target.value)}
          className="report-select"
        >
          <option value="monthly">Monthly Report</option>
          <option value="quarterly">Quarterly Report</option>
          <option value="yearly">Yearly Report</option>
          <option value="custom">Custom Range</option>
        </select>

        <input
          type="date"
          value={dateRange.start}
          onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
          className="date-input"
        />
        <input
          type="date"
          value={dateRange.end}
          onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
          className="date-input"
        />
      </div>

      <div className="report-summary">
        <div className="summary-card">
          <h3>Report Summary</h3>
          <p>Total Bills: <strong>{reportData.length}</strong></p>
          <p>Total Revenue: <strong>₹{totalRevenue.toFixed(2)}</strong></p>
          <p>Average Bill: <strong>₹{reportData.length > 0 ? (totalRevenue / reportData.length).toFixed(2) : '0.00'}</strong></p>
        </div>
      </div>

      <div className="report-table">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Tax</th>
              <th>Discount</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {reportData
              .slice((currentPage - 1) * billsPerPage, currentPage * billsPerPage)
              .map((bill, index) => (
                <tr key={index}>
                  <td>{bill.customerName}</td>
                  <td>{bill.date}</td>
                  <td>₹{bill.amount?.toFixed(2)}</td>
                  <td>₹{bill.tax?.toFixed(2)}</td>
                  <td>₹{bill.discount?.toFixed(2)}</td>
                  <td><strong>₹{bill.total?.toFixed(2)}</strong></td>
                </tr>
              ))}
          </tbody>
        </table>
        
        <div className="pagination">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          <span>Page {currentPage} of {Math.ceil(reportData.length / billsPerPage)}</span>
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(reportData.length / billsPerPage)))}
            disabled={currentPage === Math.ceil(reportData.length / billsPerPage)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;