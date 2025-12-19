export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';
export const LOAD_CART = 'LOAD_CART';
export const LOGOUT = 'LOGOUT';

export const addToCart = (product) => ({
  type: ADD_TO_CART,
  payload: product,
});

export const removeFromCart = (id, color) => ({
  type: REMOVE_FROM_CART,
  payload: { id, color },
});

export const updateQuantity = (id, color, qty) => ({
  type: UPDATE_QUANTITY,
  payload: { id, color, qty }
});

export const clearCart = () => ({
  type: CLEAR_CART
});

export const logout = () => ({
  type: LOGOUT
});

export const loadCart = () => {
  const userEmail = localStorage.getItem('userEmail');
  const key = userEmail ? `cart_${userEmail}` : 'cart_guest';
  
  const saved = localStorage.getItem(key);
  const items = saved ? JSON.parse(saved) : [];

  return {
    type: LOAD_CART,
    payload: items
  };
};