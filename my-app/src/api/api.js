import axios from 'axios';

const client = axios.create({
  baseURL: 'http://127.0.0.1:5000', 
});

export const fetchProducts = async (filters) => {
  const response = await client.get('/products', { params: filters });
  return response.data;
};

export const fetchProductById = async (id) => {
  const response = await client.get(`/products/${id}`);
  return response.data;
};