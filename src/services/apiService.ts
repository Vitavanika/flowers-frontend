import axios from 'axios';

const api = axios.create({
  baseURL: 'https://flowers-backend-j5fm.onrender.com/api',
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