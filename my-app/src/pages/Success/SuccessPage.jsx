import React from 'react';
import { Link } from 'react-router-dom';

export default function SuccessPage() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ color: '#28a745' }}>Дякуємо!</h1>
      <p style={{ fontSize: '1.2rem' }}>Ваше замовлення успішно прийнято.</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px', textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
        На головну
      </Link>
    </div>
  );
}