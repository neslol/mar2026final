import axios from 'axios';
import { API_BASE_URL } from '../constants/config';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
      timeout: 15000,
});

    export const productAPI = {
      getAll: () => api.get('/products').then((r) => r.data),
      create: (data) => api.post('/products', data).then((r) => r.data),
      update: (id, data) => api.put(`/products/${id}`, data).then((r) => r.data),
      delete: (id) => api.delete(`/products/${id}`),
    };

export default api;