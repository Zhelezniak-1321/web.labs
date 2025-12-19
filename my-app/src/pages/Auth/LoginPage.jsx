import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadCart } from '../../redux/cartActions';
import './Auth.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('userEmail')) {
      navigate('/');
    }
  }, [navigate]);
  const validationSchema = Yup.object({
    email: Yup.string().email('Некоректний email').required("Обов'язкове поле"),
    password: Yup.string().required("Обов'язкове поле"),
  });

  const handleSubmit = (values, { setErrors }) => {

    const dbUsers = JSON.parse(localStorage.getItem('db_users') || '[]');
    
    const user = dbUsers.find(u => u.email === values.email && u.password === values.password);

    if (user) {
      localStorage.setItem('userEmail', user.email);
      dispatch(loadCart()); 
      navigate('/');
    } else {
      setErrors({ email: 'Невірний email або пароль' });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Вхід</h2>
        <Formik 
          initialValues={{ email: '', password: '' }} 
          validationSchema={validationSchema} 
          onSubmit={handleSubmit}
        >
          <Form className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <Field name="email" type="email" placeholder="user@example.com" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Пароль</label>
              <Field name="password" type="password" placeholder="******" />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <button type="submit" className="auth-btn">Увійти</button>
          </Form>
        </Formik>
        <p className="auth-redirect">
          Немає акаунту? <Link to="/register">Зареєструватися</Link>
        </p>
      </div>
    </div>
  );
}