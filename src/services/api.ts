import axios from 'axios';

// Backend base URL — override with VITE_API_URL in a .env file.
// Defaults to the NestJS dev server (see backend-fiap PORT / CORS_ORIGINS).
const baseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('techblog_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
