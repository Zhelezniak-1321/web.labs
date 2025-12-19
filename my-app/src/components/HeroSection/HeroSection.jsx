// src/components/HeroSection/HeroSection.jsx
import React from 'react';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Welcome to E-commerce Store</h1>
        <p>Discover and buy your favorite products quickly and easily!</p>

        <a href="/catalog" className="hero-button">Shop Now</a>
      </div>
    </section>
  );
}
