import axios from 'axios';
import type { OrderData } from '../types';

const api = axios.create({
  baseURL: 'https://flowers-backend-j5fm.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getFlowers = async () => {
  try {
    const response = await api.get('/flowers');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching flowers:', error);
    return [];
  }
};

export const createOrder = async (orderData: OrderData) => {
  try {
    const response = await api.post('/orders', orderData);
    return response.data;
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};
