import axios from 'axios';

// Get API URL from environment or use default
const getApiUrl = () => {
  // For explicit backend URL environment variable (recommended for production)
  if (process.env.REACT_APP_BACKEND_URL) {
    return process.env.REACT_APP_BACKEND_URL;
  }
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  // For local development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'https://noruxe-cursor-1.onrender.com//api';
  }
  // For production Render deployments - use explicit backend service URL
  // This is the recommended approach as different services will have different URLs
  console.warn('REACT_APP_BACKEND_URL not set. Using fallback URL.');
  if (window.location.hostname.includes('onrender.com')) {
    // For Render, you MUST set REACT_APP_BACKEND_URL to your backend service URL
    // e.g., https://noruxe-cursor-1.onrender.com/api
    console.warn('Please set REACT_APP_BACKEND_URL environment variable for Render deployment');
    return 'https://noruxe-cursor-1.onrender.com/api';
  }
  // Fallback for other deployments
  const port = window.location.port ? ':' + window.location.port : '';
  return `${window.location.protocol}//${window.location.hostname}${port}/api`;
};

const API_URL = getApiUrl();

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors (unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;
