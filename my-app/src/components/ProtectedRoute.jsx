import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export const ProtectedRoute = () => {
  const isAuth = localStorage.getItem('userEmail');
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
};