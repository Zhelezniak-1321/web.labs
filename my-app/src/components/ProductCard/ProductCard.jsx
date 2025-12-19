// src/components/ProductCard/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <Link to={`/item/${product.id}`} className="product-card">
      <h3 className="product-name">{product.name}</h3>
      <p className="product-desc">{product.desc}</p>
      <p className="product-price">{product.price} ₴</p>
      <button className="view-btn">Детальніше</button>
    </Link>
  );
}
