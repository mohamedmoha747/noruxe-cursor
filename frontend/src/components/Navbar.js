import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';
import { getCartItemCount } from '../utils/cart';
import './Navbar.css';

const Navbar = ({ cartCount }) => {
  const itemCount = cartCount || getCartItemCount();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/menu" className="navbar-brand">
          <h1>Norukks</h1>
        </Link>
        <div className="navbar-cart">
          <Link to="/checkout" className="cart-link">
            <FaShoppingCart className="cart-icon" />
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
