import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../redux/cartActions';
import { useNavigate } from 'react-router-dom'; // <--- ADD
import './Cart.css';

export default function Cart() {
  const cartItems = useSelector(state => state.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate(); // <--- ADD

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleQuantityChange = (id, color, currentQty, change) => {
    const newQty = currentQty + change;
    if (newQty < 1) return;
    dispatch(updateQuantity(id, color, newQty));
  };

  return (
    <div className="cart-page">
      <h2>Ваш кошик</h2>
      
      {cartItems.length === 0 ? (
        <p>Кошик порожній.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item, index) => (
            <div key={`${item.id}-${item.color}-${index}`} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-img"/>
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p style={{ color: '#555', fontSize: '0.9rem' }}>Color: <b>{item.color}</b></p>
                <p className="price-text">{item.price * item.qty} ₴</p>
              </div>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={() => handleQuantityChange(item.id, item.color, item.qty, -1)}>−</button>
                <span className="qty-value">{item.qty}</span>
                <button className="qty-btn" onClick={() => handleQuantityChange(item.id, item.color, item.qty, 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id, item.color))}>✕</button>
            </div>
          ))}
          
          <div className="cart-total">
            <h3>Разом: {total} ₴</h3>
            {/* Кнопка веде на /checkout */}
            <button className="checkout-btn" onClick={() => navigate('/checkout')}>Оформити замовлення</button>
          </div>
        </div>
      )}
    </div>
  );
}