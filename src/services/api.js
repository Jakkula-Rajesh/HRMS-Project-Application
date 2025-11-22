import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API_BASE || 'http://localhost:5000/api' });

api.setToken = (token) => {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
};

api.getToken = () => localStorage.getItem('token');

api.interceptors.request.use((config) => {
  const token = api.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
