import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/cartActions';
import './Navigation.css';

export default function Navigation() {
  const cartItems = useSelector(state => state.cartItems);
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuth = localStorage.getItem('userEmail');

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navigation">
      <ul>
        {isAuth ? (
          <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/catalog">Catalog</Link></li>
            <li>
              <Link to="/cart" className="cart-link">
                Cart {totalCount > 0 && <span>({totalCount})</span>}
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.1rem', fontWeight: '500' }}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
             <li><Link to="/login">Login</Link></li>
             <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}