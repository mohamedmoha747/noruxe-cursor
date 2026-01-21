import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import './OrderConfirmationPage.css';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await api.get(`/orders/public/${orderId}`);
        if (response.data) {
          setOrder(response.data);
        } else {
          setOrder(null);
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching order:', error);
        setOrder(null);
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return '#ff9800';
      case 'PREPARING':
        return '#2196f3';
      case 'READY':
        return '#4caf50';
      case 'DELIVERED':
        return '#8bc34a';
      default:
        return '#666';
    }
  };

  if (loading) {
    return (
      <div className="order-confirmation-page">
        <Navbar />
        <div className="container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="order-confirmation-page">
        <Navbar />
        <div className="container">
          <div className="error-message">
            <h2>Order not found</h2>
            <Link to="/menu" className="btn btn-primary">Back to Menu</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="order-confirmation-page">
      <Navbar />
      <div className="container">
        <div className="confirmation-card">
          <div className="success-icon">✓</div>
          <h1>Order Confirmed!</h1>
          <p className="order-id">Order ID: {order._id}</p>
          
          <div className="status-badge" style={{ backgroundColor: getStatusColor(order.status) }}>
            {order.status}
          </div>

          <div className="order-details">
            <div className="detail-section">
              <h3>Order Type</h3>
              <p>{order.orderType === 'DINE_IN' ? 'Dine-In' : 'Home Delivery'}</p>
            </div>

            {order.orderType === 'DINE_IN' && (
              <div className="detail-section">
                <h3>Table Number</h3>
                <p>Table {order.tableNumber}</p>
              </div>
            )}

            {order.orderType === 'DELIVERY' && (
              <>
                <div className="detail-section">
                  <h3>Customer Name</h3>
                  <p>{order.customerName}</p>
                </div>
                <div className="detail-section">
                  <h3>Mobile Number</h3>
                  <p>{order.customerMobile}</p>
                </div>
                <div className="detail-section">
                  <h3>Delivery Address</h3>
                  <p>{order.deliveryAddress.fullAddress}</p>
                  {order.deliveryAddress.landmark && (
                    <p>Landmark: {order.deliveryAddress.landmark}</p>
                  )}
                  <p>Pincode: {order.deliveryAddress.pincode}</p>
                </div>
              </>
            )}

            <div className="detail-section">
              <h3>Ordered Items</h3>
              <div className="items-list">
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span className="item-name">{item.name}</span>
                    <span className="item-quantity">x{item.quantity}</span>
                    <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-section total-section">
              <h3>Total Amount</h3>
              <p className="total-amount">₹{order.totalAmount.toFixed(2)}</p>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to="/menu" className="btn btn-primary">Order More</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
