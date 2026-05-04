import React, { useState, useEffect } from 'react';

const ProductBilling = () => {
  const [products, setProducts] = useState([]);
  const [billItems, setBillItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    setProducts(savedProducts.filter(p => p.stock > 0));
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToBill = (product) => {
    const existingItem = billItems.find(item => item.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setBillItems(billItems.map(item =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
            : item
        ));
      } else {
        alert('Not enough stock available!');
      }
    } else {
      setBillItems([...billItems, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        total: product.price,
        availableStock: product.stock
      }]);
    }
  };

  const updateQuantity = (id, newQuantity) => {
    const product = products.find(p => p.id === id);
    
    if (newQuantity > product.stock) {
      alert('Not enough stock available!');
      return;
    }
    
    if (newQuantity <= 0) {
      setBillItems(billItems.filter(item => item.id !== id));
    } else {
      setBillItems(billItems.map(item =>
        item.id === id 
          ? { ...item, quantity: newQuantity, total: newQuantity * item.price }
          : item
      ));
    }
  };

  const removeFromBill = (id) => {
    setBillItems(billItems.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return billItems.reduce((sum, item) => sum + item.total, 0).toFixed(2);
  };

  const generateBill = () => {
    if (!customerName.trim()) {
      alert('Please enter customer name');
      return;
    }
    
    if (billItems.length === 0) {
      alert('Please add items to the bill');
      return;
    }

    // Update product stock
    const updatedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    billItems.forEach(billItem => {
      const productIndex = updatedProducts.findIndex(p => p.id === billItem.id);
      if (productIndex !== -1) {
        updatedProducts[productIndex].stock -= billItem.quantity;
      }
    });
    localStorage.setItem('products', JSON.stringify(updatedProducts));

    // Save bill
    const subtotal = parseFloat(calculateTotal());
    const tax = subtotal * 0.18; // 18% GST
    const discount = 0; // No discount for now
    const total = subtotal + tax - discount;
    
    const bill = {
      id: Date.now(),
      customerName,
      items: billItems,
      amount: subtotal,
      tax: tax,
      discount: discount,
      total: total,
      date: new Date().toISOString().split('T')[0],
      status: 'Paid',
      createdAt: new Date().toISOString()
    };

    const existingBills = JSON.parse(localStorage.getItem('bills') || '[]');
    localStorage.setItem('bills', JSON.stringify([...existingBills, bill]));

    alert('Bill generated successfully!');
    
    // Reset form
    setBillItems([]);
    setCustomerName('');
    loadProducts(); // Reload to update stock
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>🧾 Product Billing</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '20px' }}>
        {/* Products Section */}
        <div>
          <h3>Available Products</h3>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '15px',
              borderRadius: '5px',
              border: '1px solid #ddd'
            }}
          />
          
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {filteredProducts.map(product => (
              <div key={product.id} style={{
                background: 'white',
                padding: '15px',
                marginBottom: '10px',
                borderRadius: '8px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 5px 0' }}>{product.name}</h4>
                  <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
                    ₹{product.price} | Stock: {product.stock} | {product.category}
                  </p>
                </div>
                <button
                  onClick={() => addToBill(product)}
                  style={{
                    padding: '8px 16px',
                    background: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add to Bill
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Bill Section */}
        <div>
          <h3>Current Bill</h3>
          
          <div style={{ marginBottom: '15px' }}>
            <label>Customer Name:</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                marginTop: '5px',
                borderRadius: '5px',
                border: '1px solid #ddd'
              }}
              placeholder="Enter customer name"
            />
          </div>

          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            minHeight: '400px'
          }}>
            {billItems.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666', marginTop: '50px' }}>
                No items added to bill
              </p>
            ) : (
              <>
                {billItems.map(item => (
                  <div key={item.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 0',
                    borderBottom: '1px solid #eee'
                  }}>
                    <div style={{ flex: 1 }}>
                      <h5 style={{ margin: '0 0 5px 0' }}>{item.name}</h5>
                      <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
                        ₹{item.price} each
                      </p>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{
                          width: '30px',
                          height: '30px',
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        -
                      </button>
                      
                      <span style={{ minWidth: '30px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{
                          width: '30px',
                          height: '30px',
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                      >
                        +
                      </button>
                      
                      <span style={{ minWidth: '60px', textAlign: 'right', fontWeight: 'bold' }}>
                        ₹{item.total.toFixed(2)}
                      </span>
                      
                      <button
                        onClick={() => removeFromBill(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#ef4444',
                          cursor: 'pointer',
                          fontSize: '18px'
                        }}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
                
                <div style={{
                  marginTop: '20px',
                  paddingTop: '20px',
                  borderTop: '2px solid #667eea'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Subtotal:</span>
                    <span>₹{calculateTotal()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                    <span>Tax (18% GST):</span>
                    <span>₹{(parseFloat(calculateTotal()) * 0.18).toFixed(2)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span>Discount:</span>
                    <span>₹0.00</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    borderTop: '1px solid #ddd',
                    paddingTop: '10px'
                  }}>
                    <span>Total:</span>
                    <span>₹{(parseFloat(calculateTotal()) * 1.18).toFixed(2)}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <button
            onClick={generateBill}
            disabled={billItems.length === 0 || !customerName.trim()}
            style={{
              width: '100%',
              padding: '15px',
              marginTop: '15px',
              background: billItems.length === 0 || !customerName.trim() ? '#ccc' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: billItems.length === 0 || !customerName.trim() ? 'not-allowed' : 'pointer'
            }}
          >
            Generate Bill
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductBilling;