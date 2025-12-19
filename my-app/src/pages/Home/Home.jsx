// src/pages/Home/Home.jsx
import React from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import FeaturedProducts from '../../components/FeaturedProducts/FeaturedProducts';
import Navigation from '../../components/Navigation/Navigation';
import Footer from '../../components/Footer/Footer';
import './Home.css';

export default function Home() {
  return (
    <>
      {/* <Navigation /> */}
      <HeroSection />
      <FeaturedProducts />
      {/* <Footer /> */}
    </>
  );
}
