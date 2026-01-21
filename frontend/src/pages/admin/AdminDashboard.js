import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { FaUtensils, FaShoppingCart, FaTable, FaSignOutAlt, FaChartLine, FaImage } from 'react-icons/fa';
import api from '../../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    todayRevenue: 0,
    totalMenuItems: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [ordersRes, menuRes, statsRes] = await Promise.all([
        api.get('/orders'),
        api.get('/menu'),
        api.get('/orders/stats/daily')
      ]);

      const orders = ordersRes.data;
      const menuItems = menuRes.data;
      const dailyStats = statsRes.data;

      setStats({
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'PENDING' || o.status === 'PREPARING').length,
        todayRevenue: dailyStats.totalRevenue || 0,
        totalMenuItems: menuItems.length
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Norukks Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin" className="nav-item active">
            <FaChartLine /> Dashboard
          </Link>
          <Link to="/admin/orders" className="nav-item">
            <FaShoppingCart /> Orders
          </Link>
          <Link to="/admin/menu" className="nav-item">
            <FaUtensils /> Menu
          </Link>
          <Link to="/admin/tables" className="nav-item">
            <FaTable /> Tables
          </Link>
          <Link to="/admin/banner" className="nav-item">
            <FaImage /> Banner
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
          <h1>Dashboard</h1>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: '#2196f3' }}>
                <FaShoppingCart />
              </div>
              <div className="stat-info">
                <h3>Total Orders</h3>
                <p className="stat-value">{stats.totalOrders}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: '#ff9800' }}>
                <FaShoppingCart />
              </div>
              <div className="stat-info">
                <h3>Pending Orders</h3>
                <p className="stat-value">{stats.pendingOrders}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: '#4caf50' }}>
                <FaChartLine />
              </div>
              <div className="stat-info">
                <h3>Today's Revenue</h3>
                <p className="stat-value">₹{stats.todayRevenue.toFixed(2)}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: '#d32f2f' }}>
                <FaUtensils />
              </div>
              <div className="stat-info">
                <h3>Menu Items</h3>
                <p className="stat-value">{stats.totalMenuItems}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
