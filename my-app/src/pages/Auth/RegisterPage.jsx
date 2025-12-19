import React, { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loadCart } from '../../redux/cartActions';
import './Auth.css';

export default function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem('userEmail')) {
      navigate('/');
    }
  }, [navigate]);

  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  const validationSchema = Yup.object({
    email: Yup.string()
      .matches(emailRegex, 'Введіть коректний email (наприклад .com)')
      .required("Обов'язкове поле"),
    password: Yup.string()
      .min(6, 'Мінімум 6 символів')
      .required("Обов'язкове поле"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Паролі не співпадають')
      .required("Обов'язкове поле"),
  });

  const handleSubmit = (values, { setErrors }) => {
    const dbUsers = JSON.parse(localStorage.getItem('db_users') || '[]');
    
    if (dbUsers.find(u => u.email === values.email)) {
      setErrors({ email: 'Користувач з таким email вже існує' });
      return;
    }

    const newUser = { email: values.email, password: values.password };
    dbUsers.push(newUser);
    localStorage.setItem('db_users', JSON.stringify(dbUsers));

    localStorage.setItem('userEmail', values.email);
    dispatch(loadCart());
    navigate('/');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Реєстрація</h2>
        <Formik 
          initialValues={{ email: '', password: '', confirmPassword: '' }} 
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

            <div className="form-group">
              <label>Підтвердження паролю</label>
              <Field name="confirmPassword" type="password" placeholder="******" />
              <ErrorMessage name="confirmPassword" component="div" className="error" />
            </div>

            <button type="submit" className="auth-btn">Зареєструватися</button>
          </Form>
        </Formik>
        <p className="auth-redirect">
          Вже є акаунт? <Link to="/login">Увійти</Link>
        </p>
      </div>
    </div>
  );
}