// Initialize sample data on app load
export const initializeSampleData = () => {
  // Initialize sample products if not exists
  if (!localStorage.getItem('products')) {
    const sampleProducts = [
      { id: 1, name: 'Laptop', price: 75000, category: 'Electronics', description: 'High-performance laptop', stock: 25, createdAt: new Date().toISOString() },
      { id: 2, name: 'T-Shirt', price: 1500, category: 'Clothing', description: 'Cotton t-shirt', stock: 100, createdAt: new Date().toISOString() },
      { id: 3, name: 'Coffee Mug', price: 999, category: 'Home', description: 'Ceramic coffee mug', stock: 50, createdAt: new Date().toISOString() },
      { id: 4, name: 'Smartphone', price: 55000, category: 'Electronics', description: 'Latest smartphone', stock: 15, createdAt: new Date().toISOString() },
      { id: 5, name: 'Book', price: 1999, category: 'Books', description: 'Programming guide', stock: 8, createdAt: new Date().toISOString() }
    ];
    localStorage.setItem('products', JSON.stringify(sampleProducts));
  }

  // Initialize sample bills if not exists
  if (!localStorage.getItem('bills')) {
    const sampleBills = [
      { id: 1, customerName: 'John Doe', total: 150.00, date: '2024-01-15', status: 'Paid', items: [] },
      { id: 2, customerName: 'Jane Smith', total: 250.50, date: '2024-01-16', status: 'Pending', items: [] },
      { id: 3, customerName: 'Bob Johnson', total: 75.25, date: '2024-01-17', status: 'Paid', items: [] }
    ];
    localStorage.setItem('bills', JSON.stringify(sampleBills));
  }
};

export default initializeSampleData;