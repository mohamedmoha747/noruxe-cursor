import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaUpload, FaTrash } from 'react-icons/fa';
import api from '../../utils/api';
import './AdminBanner.css';

const AdminBanner = () => {
  const navigate = useNavigate();
  const [bannerUrl, setBannerUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchBanner();
  }, []);

const fetchBanner = async () => {
  try {
    const response = await api.get('/banner');
    if (response.data.bannerUrl) {
      const baseUrl =
        process.env.REACT_APP_BACKEND_URL ||
        'https://noruxe-cursor-1.onrender.com';
      const url = `${baseUrl}${response.data.bannerUrl}`;
      setBannerUrl(url);
      setImagePreview(url);
    }
  } catch (error) {
    console.error('Error fetching banner:', error);
  }
};


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!imageFile) {
      alert('Please select an image');
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('banner', imageFile);

      const response = await api.post('/banner', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setBannerUrl(`https://noruxe-cursor-1.onrender.com${response.data.bannerUrl}`);
      setImageFile(null);
      alert('Banner uploaded successfully');
    } catch (error) {
      console.error('Error uploading banner:', error);
      alert('Failed to upload banner');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete the banner?')) {
      try {
        await api.delete('/banner');
        setBannerUrl('');
        setImagePreview('');
        alert('Banner deleted successfully');
      } catch (error) {
        console.error('Error deleting banner:', error);
        alert('Failed to delete banner');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="admin-banner">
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
          <Link to="/admin/tables" className="nav-item">
            Tables
          </Link>
          <Link to="/admin/banner" className="nav-item active">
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
          <h1>Banner Management</h1>
        </div>

        <div className="banner-section">
          <div className="banner-preview">
            <h3>Current Banner</h3>
            {imagePreview ? (
              <div className="preview-container">
                <img src={imagePreview} alt="Banner Preview" />
              </div>
            ) : (
              <div className="no-banner">
                <p>No banner uploaded</p>
              </div>
            )}
          </div>

          <div className="banner-upload">
            <h3>Upload New Banner</h3>
            <div className="upload-controls">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                id="banner-upload-input"
                style={{ display: 'none' }}
              />
              <label htmlFor="banner-upload-input" className="btn btn-secondary">
                <FaUpload /> Select Image
              </label>
              {imageFile && (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={handleUpload}
                    disabled={loading}
                  >
                    {loading ? 'Uploading...' : 'Upload Banner'}
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(bannerUrl);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
              {bannerUrl && (
                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  <FaTrash /> Delete Banner
                </button>
              )}
            </div>
            <p className="upload-hint">
              Recommended size: 1200x300px or similar aspect ratio. Max file size: 10MB
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminBanner;
