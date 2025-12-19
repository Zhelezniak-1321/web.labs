// src/components/Footer/Footer.jsx
import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2025 Ecommerce.</p>
      <div className="footer-links">
        <a href="/">Home</a>
        <a href="/catalog">Catalog</a>
        <a href="/contact">Contact</a>
      </div>
    </footer>
  );
}
