// src/components/FeaturedProducts/FeaturedProducts.jsx
import React, { useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './FeaturedProducts.css';

export default function FeaturedProducts() {
  const allProducts = [
    { id: 1, name: 'Ноутбук', price: 28999, image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Мишка', price: 599, image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Клавіатура', price: 1299, image: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Навушники', price: 1999, image: 'https://via.placeholder.com/150' },
    { id: 5, name: 'Зарядка', price: 499, image: 'https://via.placeholder.com/150' },
  ];

  const [showAll, setShowAll] = useState(false);

  const visibleProducts = showAll ? allProducts : allProducts.slice(0, 3);

  const toggleShowAll = () => {
    setShowAll(prev => !prev);
  };

  return (
    <section className="featured-products">
      <h2>Featured Products</h2>
      <div className="products-container">
        {visibleProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <button className="view-more-btn" onClick={toggleShowAll}>
        {showAll ? 'View Less' : 'View More'}
      </button>
    </section>
  );
}
