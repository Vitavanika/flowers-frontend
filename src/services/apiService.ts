import axios from 'axios';
import type { Flower, OrderData, OrderResponse } from '../types';

const api = axios.create({
  baseURL: 'https://flowers-backend-j5fm.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getFlowers = async (): Promise<Flower[]> => {
  try {
    const response = await api.get<{ data: Flower[] }>('/flowers');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching flowers:', error);
    return [];
  }
};

export const createOrder = async (
  orderData: OrderData,
): Promise<OrderResponse> => {
  try {
    const response = await api.post('/orders', orderData);
    return response.data;
  } catch (error) {
    const message =
      axios.isAxiosError(error) && error.response?.data?.message
        ? error.response.data.message
        : 'Помилка створення замовлення';
    throw new Error(message);
  }
};
