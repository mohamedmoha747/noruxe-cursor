// Cart utility functions
export const getCart = () => {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
};

export const addToCart = (item) => {
  const cart = getCart();
  const existingItem = cart.find(cartItem => cartItem.menuItemId === item._id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      menuItemId: item._id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  return cart;
};

export const removeFromCart = (menuItemId) => {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.menuItemId !== menuItemId);
  localStorage.setItem('cart', JSON.stringify(updatedCart));
  return updatedCart;
};

export const updateCartItemQuantity = (menuItemId, quantity) => {
  const cart = getCart();
  const item = cart.find(item => item.menuItemId === menuItemId);
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(menuItemId);
    }
    item.quantity = quantity;
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem('cart');
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

export const getCartItemCount = () => {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
};
