import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getCart, clearCart, getCartTotal, updateCartItemQuantity, removeFromCart } from '../utils/cart';
import api from '../utils/api';
import './CheckoutPage.css';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');
  const [cart, setCart] = useState([]);
  const [orderType, setOrderType] = useState(tableNumber ? 'DINE_IN' : 'DELIVERY');
  const [localTableNumber, setLocalTableNumber] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Delivery form fields
  const [formData, setFormData] = useState({
    customerName: '',
    customerMobile: '',
    fullAddress: '',
    landmark: '',
    pincode: ''
  });

  useEffect(() => {
    const cartItems = getCart();
    if (cartItems.length === 0) {
      navigate('/menu');
      return;
    }
    setCart(cartItems);
    
    if (tableNumber) {
      setOrderType('DINE_IN');
    } else {
      setOrderType('DELIVERY');
    }
  }, [navigate, tableNumber]);

  const handleQuantityChange = (menuItemId, newQuantity) => {
    const updatedCart = updateCartItemQuantity(menuItemId, newQuantity);
    setCart(updatedCart);
  };

  const handleRemoveItem = (menuItemId) => {
    const updatedCart = removeFromCart(menuItemId);
    setCart(updatedCart);
    if (updatedCart.length === 0) {
      navigate('/menu');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (orderType === 'DELIVERY') {
      if (!formData.customerName || !formData.customerMobile || !formData.fullAddress || !formData.pincode) {
        alert('Please fill all required fields');
        return false;
      }
      if (formData.customerMobile.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return false;
      }
    }

    if (orderType === 'DINE_IN') {
      const table = tableNumber || localTableNumber;
      if (!table || isNaN(table) || parseInt(table) < 1) {
        alert('Please provide a valid table number for dine-in orders');
        return false;
      }
    }

    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    if (cart.length === 0) {
      alert('Your cart is empty. Please add items to cart.');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        orderType,
        items: cart.map(item => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity
        }))
      };

      if (orderType === 'DINE_IN') {
        const resolvedTableNumber = tableNumber ? parseInt(tableNumber) : (localTableNumber ? parseInt(localTableNumber) : null);
        if (!resolvedTableNumber || isNaN(resolvedTableNumber) || resolvedTableNumber < 1) {
          alert('Please provide a valid table number for dine-in orders');
          setLoading(false);
          return;
        }
        orderData.tableNumber = resolvedTableNumber;
      } else {
        orderData.customerName = formData.customerName.trim();
        orderData.customerMobile = formData.customerMobile.trim();
        orderData.deliveryAddress = {
          fullAddress: formData.fullAddress.trim(),
          landmark: formData.landmark.trim(),
          pincode: formData.pincode.trim()
        };
      }

      const response = await api.post('/orders', orderData);
      
      if (response.data && response.data._id) {
        clearCart();
        navigate(`/order-confirmation/${response.data._id}`);
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      const errorMessage = error.response?.data?.message 
        || error.message 
        || 'Failed to place order. Please check your connection and try again.';
      alert(errorMessage);
      setLoading(false);
    }
  };

  const total = getCartTotal();

  return (
    <div className="checkout-page">
      <Navbar />
      <div className="checkout-container">
        <h1 className="checkout-title">Checkout</h1>
        
        {tableNumber ? (
          <div className="order-type-badge">
            <span>Dine-In Order - Table {tableNumber}</span>
          </div>
        ) : (
          <div className="order-type-controls">
            <label className={`order-type-option ${orderType === 'DELIVERY' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="orderType"
                value="DELIVERY"
                checked={orderType === 'DELIVERY'}
                onChange={() => setOrderType('DELIVERY')}
              />
              Home Delivery
            </label>

            <label className={`order-type-option ${orderType === 'DINE_IN' ? 'selected' : ''}`}>
              <input
                type="radio"
                name="orderType"
                value="DINE_IN"
                checked={orderType === 'DINE_IN'}
                onChange={() => setOrderType('DINE_IN')}
              />
              Dine-In
            </label>

            {orderType === 'DINE_IN' && (
              <div className="form-group table-number-group">
                <label>Table Number *</label>
                <input
                  type="number"
                  name="localTableNumber"
                  value={localTableNumber}
                  onChange={(e) => setLocalTableNumber(e.target.value)}
                  min="1"
                />
              </div>
            )}
          </div>
        )}

        <div className="checkout-content">
          <div className="checkout-left">
            <div className="cart-items-section">
              <h2>Your Order</h2>
              {cart.map(item => (
                <div key={item.menuItemId} className="cart-item">
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>₹{item.price.toFixed(2)} each</p>
                  </div>
                  <div className="cart-item-controls">
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.menuItemId, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.menuItemId, item.quantity + 1)}
                    >
                      +
                    </button>
                    <span className="item-total">₹{(item.price * item.quantity).toFixed(2)}</span>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveItem(item.menuItemId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {orderType === 'DELIVERY' && (
              <div className="delivery-form-section">
                <h2>Delivery Details</h2>
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input
                    type="tel"
                    name="customerMobile"
                    value={formData.customerMobile}
                    onChange={handleInputChange}
                    maxLength="10"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Full Address *</label>
                  <textarea
                    name="fullAddress"
                    value={formData.fullAddress}
                    onChange={handleInputChange}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Landmark</label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    maxLength="6"
                    required
                  />
                </div>
              </div>
            )}
          </div>

          <div className="checkout-right">
            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>₹0.00</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <button
                className="btn btn-primary place-order-btn"
                onClick={handlePlaceOrder}
                disabled={loading || cart.length === 0}
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
