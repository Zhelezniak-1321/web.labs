// src/pages/Catalog/Catalog.jsx
import React, { useState, useEffect } from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import ProductCard from '../../components/ProductCard/ProductCard';
// Використовуємо Spinner (з папки Loader), як ми виправили раніше
import Spinner from '../../components/loader/Loader'; 
import { fetchProducts } from '../../api/api';
import './Catalog.css';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Стейт фільтрів
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const filters = {};
        
        // Додаємо фільтри у запит тільки якщо вони активні
        if (categoryFilter !== 'All') filters.category = categoryFilter;
        if (minPrice) filters.minPrice = minPrice;
        if (maxPrice) filters.maxPrice = maxPrice;
        if (searchTerm) filters.search = searchTerm; // Відправляємо пошук на бекенд

        const data = await fetchProducts(filters);
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce: чекаємо 500мс, поки ви друкуєте, перед відправкою запиту
    const timer = setTimeout(() => {
        loadData();
    }, 500);

    return () => clearTimeout(timer);

  }, [categoryFilter, minPrice, maxPrice, searchTerm]); // Додали searchTerm у залежності

  return (
    <div className="page-container">
      <div className="main-content">
        <HeroSection />

        <div className="catalog-controls">
          <input
            type="text"
            placeholder="SEARCH PRODUCTS..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="category-select"
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
          </select>

          <div className="price-filter">
            <label>Price:</label>
            <input
              type="number"
              placeholder="From"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
              className="price-input"
            />
            <span>—</span>
            <input
              type="number"
              placeholder="To"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
              className="price-input"
            />
          </div>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="catalog-products">
            {products.length > 0 ? (
              products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <p style={{ width: '100%', textAlign: 'center', marginTop: '20px' }}>
                No products found.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}