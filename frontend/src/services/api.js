import axios from 'axios';

const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const fallbackApiUrl = isLocal
  ? 'http://localhost:5000/api'
  : 'https://small-task-tracker-app.onrender.com/api';

// Normalize: accept env values with or without a trailing /api
const configured = import.meta.env.VITE_API_URL || fallbackApiUrl;
const baseURL = /\/api\/?$/.test(configured)
  ? configured.replace(/\/$/, '')
  : `${configured.replace(/\/$/, '')}/api`;

const api = axios.create({ baseURL });

//runs before each api request , attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
