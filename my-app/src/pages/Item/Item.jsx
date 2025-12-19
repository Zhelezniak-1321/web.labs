import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/cartActions';
import { fetchProductById } from '../../api/api';
import Spinner from '../../components/loader/Loader';
import './Item.css';

export default function Item() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedColor, setSelectedColor] = useState('Black');
  
  const dispatch = useDispatch();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      const productWithColor = {
        ...product,
        color: selectedColor
      };
      
      dispatch(addToCart(productWithColor));
    }
  };

  if (loading) return <Spinner />;
  if (!product) return <div className="error-msg">Товар не знайдено</div>;

  return (
    <section className="item-page">
      <img src={product.image} alt={product.name} className="item-image"/>
      <div className="item-info">
        <h2>{product.name}</h2>
        <p className="item-price">{product.price} ₴</p>
        
        <div className="color-section">
          <span className="color-selection-title">Оберіть колір: {selectedColor}</span>
          
          <div className="color-options">
            <button 
              className={`color-btn btn-black ${selectedColor === 'Black' ? 'active' : ''}`}
              onClick={() => setSelectedColor('Black')}
              title="Black"
            ></button>

            <button 
              className={`color-btn btn-white ${selectedColor === 'White' ? 'active' : ''}`}
              onClick={() => setSelectedColor('White')}
              title="White"
            ></button>
          </div>
        </div>

        <p className="item-desc">{product.desc}</p>
        
        <button 
          className="buy-btn" 
          onClick={handleAddToCart}
        >
          Додати в кошик
        </button>
      </div>
    </section>
  );
}