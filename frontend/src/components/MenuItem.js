import React, { memo } from 'react';
import { FaPlus } from 'react-icons/fa';
import './MenuItem.css';

const MenuItem = memo(({ item, onAddToCart }) => {
  const getImageUrl = () => {
    if (!item.image) {
      return 'https://via.placeholder.com/300x200?text=No+Image';
    }
    if (item.image.startsWith('http')) {
      return item.image;
    }
    // const baseUrl = process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000';
    // return `${baseUrl}${item.image}`;
    const baseUrl = process.env.REACT_APP_BACKEND_URL;
return `${baseUrl}${item.image}`;

  };

  const imageUrl = getImageUrl();

  return (
    <div className={`menu-item ${!item.isAvailable ? 'unavailable' : ''}`}>
      <div className="menu-item-image">
        <img src={imageUrl} alt={item.name} />
        {!item.isAvailable && (
          <div className="unavailable-overlay">
            <span>Unavailable</span>
          </div>
        )}
      </div>
      <div className="menu-item-content">
        <h3 className="menu-item-name">{item.name}</h3>
        {item.description && (
          <p className="menu-item-description">{item.description}</p>
        )}
        <div className="menu-item-footer">
          <span className="menu-item-price">₹{item.price.toFixed(2)}</span>
          {item.isAvailable && (
            <button
              className="add-to-cart-btn"
              onClick={() => onAddToCart(item)}
            >
              <FaPlus /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

MenuItem.displayName = 'MenuItem';

export default MenuItem;
