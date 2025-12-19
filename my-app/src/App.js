import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadCart } from './redux/cartActions';

import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Item from './pages/Item/Item';
import Cart from './pages/Cart/Cart';
import Navigation from './components/Navigation/Navigation';
import Footer from './components/Footer/Footer';

// Нові сторінки
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import SuccessPage from './pages/Success/SuccessPage';
import { ProtectedRoute } from './components/ProtectedRoute';

import './App.css';

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('userEmail')) {
      dispatch(loadCart());
    }
  }, [dispatch]);

  return (
    <div className="app-container">
      <Navigation />

      <div className="main-content">
        <Routes>
          {/* Публічні маршрути */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Захищені маршрути (Тільки для авторизованих) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/item/:id" element={<Item />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/success" element={<SuccessPage />} />
          </Route>
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;