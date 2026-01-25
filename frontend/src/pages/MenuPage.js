import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MenuItem from '../components/MenuItem';
import { getCartItemCount, addToCart } from '../utils/cart';
import api from '../utils/api';
import './MenuPage.css';

const MenuPage = () => {
  const [searchParams] = useSearchParams();
  const tableNumber = searchParams.get('table');
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [bannerImage, setBannerImage] = useState('');

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        const response = await api.get('/menu');
        const items = response.data || [];
        setMenuItems(items);
        
        // Extract unique categories
        const uniqueCategories = items.length > 0 
          ? ['All', ...new Set(items.map(item => item.category))]
          : ['All'];
        setCategories(uniqueCategories);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching menu:', error);
        setMenuItems([]);
        setCategories(['All']);
        setLoading(false);
      }
    };

    const fetchBanner = async () => {
      try {
        const response = await api.get('/banner');
        if (response.data?.bannerUrl) {
          const baseUrl =
  process.env.REACT_APP_BACKEND_URL?.replace('/api', '') ||
  'https://noruxe-cursor-1.onrender.com'; 

          setBannerImage(`${baseUrl}${response.data.bannerUrl}`);
        }
      } catch (error) {
        console.error('Error fetching banners:', error);
        // Silently fail for banner
      }
    };

    fetchMenuItems();
    fetchBanner();
    setCartCount(getCartItemCount());
  }, []);

  const handleAddToCart = (item) => {
    if (!item.isAvailable) {
      alert('This item is currently not available');
      return;
    }
    addToCart(item);
    setCartCount(getCartItemCount());
  };

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="menu-page">
      <Navbar cartCount={cartCount} />
      
      {bannerImage && (
        <div className="banner-section">
          <img src={bannerImage} alt="Restaurant Banner" className="banner-image" />
        </div>
      )}
      
      <div className="menu-container">
        {tableNumber && (
          <div className="table-info">
            <h2>Table {tableNumber}</h2>
            <p>Scan the QR code to view the menu</p>
          </div>
        )}
        
        <h1 className="menu-title">Our Menu</h1>
        
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : (
          <div className="menu-grid">
            {filteredItems.length === 0 ? (
              <div className="no-items-container">
                <p className="no-items">No items available in this category</p>
                {menuItems.length === 0 && (
                  <div className="empty-menu-help">
                    <p>Menu is empty. Please contact admin to add menu items.</p>
                    {/* <p className="help-text">Admin can add items at: <a href="/admin/login">Admin Dashboard</a></p> */}
                  
<p className="help-text">
  Admin can add items at:{" "}
  <Link to="/admin/login">Admin Dashboard</Link>
</p>
                  </div>
                )}
              </div>
            ) : (
              filteredItems.map(item => (
                <MenuItem
                  key={item._id}
                  item={item}
                  onAddToCart={handleAddToCart}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
