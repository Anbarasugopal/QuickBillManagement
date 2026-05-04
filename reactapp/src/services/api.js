import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/bills';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getBills = () => api.get('/allBills');
export const getByCustomer = (customerName) => api.get('/byCustomer', { params: { customerName } });
export const getSorted = () => api.get('/sortedByDate');
export const addBill = (bill) => api.post('/addBill', bill);
export const deleteBill = (id) => api.delete(`/${id}`);