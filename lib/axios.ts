import axios from 'axios';
import Cookies from 'js-cookie';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${BASE_URL}/api`, 
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getImageUrl = (path: string | null) => {
  if (!path) return '/avatar-placeholder.png';
  if (path.startsWith("http")) return path;

  const cleanPath = path.replace(/\\/g, '/');
  
  const finalPath = cleanPath.startsWith('/') ? cleanPath.substring(1) : cleanPath;

  return `${BASE_URL}/${finalPath}`;
};

export default api;