import React, { useState, useEffect } from 'react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showStockForm, setShowStockForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    description: ''
  });
  const [stockUpdate, setStockUpdate] = useState({
    quantity: '',
    type: 'in' // 'in' for stock in, 'out' for stock out
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    setProducts(savedProducts);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const productToAdd = {
      id: Date.now(),
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: 0,
      createdAt: new Date().toISOString()
    };
    
    const updatedProducts = [...products, productToAdd];
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
    setNewProduct({ name: '', price: '', category: '', description: '' });
    setShowAddForm(false);
    alert('Product added successfully!');
  };

  const handleStockUpdate = (e) => {
    e.preventDefault();
    const quantity = parseInt(stockUpdate.quantity);
    const updatedProducts = products.map(product => {
      if (product.id === selectedProduct.id) {
        const newStock = stockUpdate.type === 'in' 
          ? product.stock + quantity 
          : Math.max(0, product.stock - quantity);
        return { ...product, stock: newStock };
      }
      return product;
    });
    
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
    setStockUpdate({ quantity: '', type: 'in' });
    setShowStockForm(false);
    setSelectedProduct(null);
    alert('Stock updated successfully!');
  };

  const openStockForm = (product) => {
    setSelectedProduct(product);
    setShowStockForm(true);
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>📦 Product Management</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{
            padding: '10px 20px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          + Add Product
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{
            background: 'white',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            border: product.stock < 10 ? '2px solid #ef4444' : '1px solid #ddd'
          }}>
            <h3>{product.name}</h3>
            <p><strong>Price:</strong> ₹{product.price}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> 
              <span style={{ 
                color: product.stock < 10 ? '#ef4444' : product.stock < 50 ? '#f59e0b' : '#10b981',
                fontWeight: 'bold',
                marginLeft: '5px'
              }}>
                {product.stock} units
              </span>
            </p>
            <p><strong>Description:</strong> {product.description}</p>
            
            <button 
              onClick={() => openStockForm(product)}
              style={{
                padding: '8px 16px',
                background: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Update Stock
            </button>
            
            {product.stock < 10 && (
              <div style={{ 
                background: '#fef2f2', 
                color: '#dc2626', 
                padding: '8px', 
                borderRadius: '4px', 
                marginTop: '10px',
                fontSize: '12px'
              }}>
                ⚠️ Low Stock Alert!
              </div>
            )}
          </div>
        ))}
      </div>

      {showAddForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '400px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h3>Add New Product</h3>
            <form onSubmit={handleAddProduct}>
              <div style={{ marginBottom: '15px' }}>
                <label>Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                  required
                />
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <label>Price (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                  required
                />
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <label>Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Food">Food</option>
                  <option value="Books">Books</option>
                  <option value="Home">Home</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd', height: '60px' }}
                />
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowAddForm(false)} style={{ flex: 1, padding: '10px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Cancel
                </button>
                <button type="submit" style={{ flex: 1, padding: '10px', background: '#667eea', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showStockForm && selectedProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '400px'
          }}>
            <h3>Update Stock - {selectedProduct.name}</h3>
            <p>Current Stock: <strong>{selectedProduct.stock} units</strong></p>
            
            <form onSubmit={handleStockUpdate}>
              <div style={{ marginBottom: '15px' }}>
                <label>Stock Operation</label>
                <select
                  value={stockUpdate.type}
                  onChange={(e) => setStockUpdate({...stockUpdate, type: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                >
                  <option value="in">Stock In (Add)</option>
                  <option value="out">Stock Out (Remove)</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={stockUpdate.quantity}
                  onChange={(e) => setStockUpdate({...stockUpdate, quantity: e.target.value})}
                  style={{ width: '100%', padding: '8px', marginTop: '5px', borderRadius: '4px', border: '1px solid #ddd' }}
                  required
                />
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setShowStockForm(false)} style={{ flex: 1, padding: '10px', background: '#6b7280', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Cancel
                </button>
                <button type="submit" style={{ flex: 1, padding: '10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Update Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;