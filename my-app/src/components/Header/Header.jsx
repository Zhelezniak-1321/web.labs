// src/components/Header/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; // 1. Хук, щоб читати дані
import './Header.css';

export default function Header() {
  // 2. Дістаємо список товарів з Redux
  const cartItems = useSelector(state => state.cartItems);

  // 3. Рахуємо загальну кількість (суму всіх qty)
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="header">
      <div className="logo">
        <h1>
          <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>Shop</Link>
        </h1>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/catalog">Catalog</Link>
        
        {/* 4. Показуємо посилання на Кошик з цифрою */}
        <Link to="/cart" style={{ fontWeight: 'bold' }}>
          Cart {totalCount > 0 && <span className="cart-badge">({totalCount})</span>}
        </Link>
      </nav>
    </header>
  );
}