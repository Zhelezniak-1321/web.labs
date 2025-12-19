import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../redux/cartActions';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const userEmail = localStorage.getItem('userEmail');
  const storageKey = `checkout_info_${userEmail}`;
  const savedData = JSON.parse(localStorage.getItem(storageKey) || '{}');

  const initialValues = {
    firstName: savedData.firstName || '',
    email: savedData.email || userEmail || '', 
    address: savedData.address || '',
    phone: savedData.phone || '',
  };

  const phoneRegex = /^\+380\d{9}$/;
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .matches(/^[A-Za-zА-Яа-яІіЇїЄє\s]+$/, "Лише букви")
      .min(2, "Занадто коротке ім'я")
      .required("Обов'язкове поле"),

    email: Yup.string()
      .matches(emailRegex, "Некоректний email (має бути @ та домен)")
      .required("Обов'язкове поле"),
      
    address: Yup.string()
      .min(10, 'Адреса має бути детальнішою')
      .required("Обов'язкове поле"),

    phone: Yup.string()
      .matches(phoneRegex, "Формат має бути: +380XX XXXXXXX")
      .required("Обов'язкове поле"),
  });

  const handleSubmit = (values) => {
    localStorage.setItem(storageKey, JSON.stringify(values));
    dispatch(clearCart());
    navigate('/success');
  };

  return (
    <div className="checkout-container">
      <h2>Оформлення замовлення</h2>
      
      <Formik 
        initialValues={initialValues} 
        validationSchema={validationSchema} 
        onSubmit={handleSubmit} 
        enableReinitialize
      >
        {({ setFieldValue }) => (
          <Form className="checkout-form">
            
            <div className="form-group">
              <label>Ім'я</label>
              <Field name="firstName" placeholder="Олександр" />
              <ErrorMessage name="firstName" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Email</label>
              <Field name="email" type="email" placeholder="email@example.com" />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Адреса доставки</label>
              <Field as="textarea" name="address" placeholder="Львів, вул. Франка 10, відділення НП №1" />
              <ErrorMessage name="address" component="div" className="error" />
            </div>

            <div className="form-group">
              <label>Телефон</label>
              <Field 
                name="phone" 
                type="tel" 
                placeholder="+380971234567"
                onChange={(e) => {
                   setFieldValue("phone", e.target.value);
                }}
              />
              <ErrorMessage name="phone" component="div" className="error" />
            </div>

            <button type="submit" className="auth-btn">Підтвердити замовлення</button>
          </Form>
        )}
      </Formik>
    </div>
  );
}