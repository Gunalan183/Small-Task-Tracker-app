import axios from 'axios';

const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const defaultApiUrl = isLocal
  ? 'http://localhost:5000/api'
  : 'https://small-task-tracker-app.onrender.com/api';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
