import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaPlus, FaQrcode, FaTrash } from 'react-icons/fa';
import api from '../../utils/api';
import './AdminTables.css';

const AdminTables = () => {
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [tableNumber, setTableNumber] = useState('');
  const [selectedTable, setSelectedTable] = useState(null);
  const [qrModal, setQrModal] = useState(false);

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tables');
      setTables(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tables:', error);
      setLoading(false);
    }
  };

  const handleCreateTable = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tables', { tableNumber: parseInt(tableNumber) });
      setTableNumber('');
      setShowModal(false);
      fetchTables();
    } catch (error) {
      console.error('Error creating table:', error);
      alert(error.response?.data?.message || 'Failed to create table');
    }
  };

  const handleDeleteTable = async (id) => {
    if (window.confirm('Are you sure you want to delete this table?')) {
      try {
        await api.delete(`/tables/${id}`);
        fetchTables();
      } catch (error) {
        console.error('Error deleting table:', error);
        alert('Failed to delete table');
      }
    }
  };

  const handleViewQR = (table) => {
    setSelectedTable(table);
    setQrModal(true);
  };

  const handleRegenerateQR = async (tableId) => {
    try {
      await api.post(`/tables/${tableId}/regenerate-qr`);
      fetchTables();
      alert('QR code regenerated successfully');
    } catch (error) {
      console.error('Error regenerating QR:', error);
      alert('Failed to regenerate QR code');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  const downloadQR = (table) => {
    const link = document.createElement('a');
    link.href = table.qrCode;
    link.download = `table-${table.tableNumber}-qr.png`;
    link.click();
  };

  return (
    <div className="admin-tables">
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <h2>Norukks Admin</h2>
        </div>
        <nav className="sidebar-nav">
          <Link to="/admin" className="nav-item">
            Dashboard
          </Link>
          <Link to="/admin/orders" className="nav-item">
            Orders
          </Link>
          <Link to="/admin/menu" className="nav-item">
            Menu
          </Link>
          <Link to="/admin/tables" className="nav-item active">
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
          <h1>Table Management</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <FaPlus /> Add Table
          </button>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : (
          <div className="tables-grid">
            {tables.map(table => (
              <div key={table._id} className="table-card">
                <div className="table-header">
                  <h3>Table {table.tableNumber}</h3>
                  {!table.isActive && (
                    <span className="inactive-badge">Inactive</span>
                  )}
                </div>
                <div className="table-qr-preview">
                  {table.qrCode ? (
                    <img src={table.qrCode} alt={`Table ${table.tableNumber} QR`} />
                  ) : (
                    <div className="no-qr">No QR Code</div>
                  )}
                </div>
                <div className="table-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleViewQR(table)}
                  >
                    <FaQrcode /> View QR
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleRegenerateQR(table._id)}
                  >
                    Regenerate
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteTable(table._id)}
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add New Table</h2>
                <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
              </div>
              <form onSubmit={handleCreateTable}>
                <div className="form-group">
                  <label>Table Number *</label>
                  <input
                    type="number"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    min="1"
                    required
                  />
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create Table
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {qrModal && selectedTable && (
          <div className="modal-overlay" onClick={() => setQrModal(false)}>
            <div className="modal-content qr-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Table {selectedTable.tableNumber} QR Code</h2>
                <button className="close-btn" onClick={() => setQrModal(false)}>×</button>
              </div>
              <div className="qr-display">
                <img src={selectedTable.qrCode} alt={`Table ${selectedTable.tableNumber} QR`} />
                <p>Scan this QR code to view the menu for Table {selectedTable.tableNumber}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => downloadQR(selectedTable)}
                >
                  Download QR Code
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTables;
