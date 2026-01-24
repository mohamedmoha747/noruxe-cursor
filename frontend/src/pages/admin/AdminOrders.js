import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import api from '../../utils/api';
import './AdminOrders.css';

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [orderTypeFilter, setOrderTypeFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    
    // Connect to Socket.io for real-time updates
    // Backend Socket.io runs on port 5000 (same as API server)
   const socketUrl =
  process.env.REACT_APP_BACKEND_URL?.replace('/api', '') ||
  'https://noruxe-cursor-1.onrender.com';

const socket = io(socketUrl, {
  transports: ['websocket', 'polling']
});

    
    socket.on('newOrder', (newOrder) => {
      setOrders(prevOrders => [newOrder, ...prevOrders]);
    });

    socket.on('orderUpdated', (updatedOrder) => {
      setOrders(prevOrders =>
        prevOrders.map(order =>
          order._id === updatedOrder._id ? updatedOrder : order
        )
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/orders');
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchOrders(); // Refresh orders
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const filteredOrders = orders.filter(order => {
    const statusMatch = filter === 'ALL' || order.status === filter;
    const typeMatch = orderTypeFilter === 'ALL' || order.orderType === orderTypeFilter;
    return statusMatch && typeMatch;
  });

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

  return (
    <div className="admin-orders">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Norukks Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin" className="nav-item">
            Dashboard
          </Link>
          <Link to="/admin/orders" className="nav-item active">
            Orders
          </Link>
          <Link to="/admin/menu" className="nav-item">
            Menu
          </Link>
          <Link to="/admin/tables" className="nav-item">
            Tables
          </Link>
          <Link to="/admin/banner" className="nav-item">
            Banner
          </Link>
        </nav>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      <div className="admin-content">
        <div className="content-header">
          <h1>Orders Management</h1>
        </div>

        <div className="filters">
          <div className="filter-group">
            <label>Status:</label>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="ALL">All</option>
              <option value="PENDING">Pending</option>
              <option value="PREPARING">Preparing</option>
              <option value="READY">Ready</option>
              <option value="DELIVERED">Delivered</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Order Type:</label>
            <select value={orderTypeFilter} onChange={(e) => setOrderTypeFilter(e.target.value)}>
              <option value="ALL">All</option>
              <option value="DINE_IN">Dine-In</option>
              <option value="DELIVERY">Delivery</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : (
          <div className="orders-list">
            {filteredOrders.length === 0 ? (
              <div className="no-orders">No orders found</div>
            ) : (
              filteredOrders.map(order => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div>
                      <h3>Order #{order._id.slice(-6)}</h3>
                      <p className="order-date">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="order-badges">
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                      <span className="type-badge">
                        {order.orderType === 'DINE_IN' ? 'Dine-In' : 'Delivery'}
                      </span>
                    </div>
                  </div>

                  <div className="order-details">
                    {order.orderType === 'DINE_IN' ? (
                      <p><strong>Table:</strong> {order.tableNumber}</p>
                    ) : (
                      <>
                        <p><strong>Customer:</strong> {order.customerName}</p>
                        <p><strong>Mobile:</strong> {order.customerMobile}</p>
                        <p><strong>Address:</strong> {order.deliveryAddress.fullAddress}</p>
                        <p><strong>Pincode:</strong> {order.deliveryAddress.pincode}</p>
                      </>
                    )}
                  </div>

                  <div className="order-items">
                    <h4>Items:</h4>
                    <ul>
                      {order.items.map((item, index) => (
                        <li key={index}>
                          {item.name} x{item.quantity} - ₹{(item.price * item.quantity).toFixed(2)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      <strong>Total: ₹{order.totalAmount.toFixed(2)}</strong>
                    </div>
                    <div className="status-actions">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="PENDING">Pending</option>
                        <option value="PREPARING">Preparing</option>
                        <option value="READY">Ready</option>
                        <option value="DELIVERED">Delivered</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
