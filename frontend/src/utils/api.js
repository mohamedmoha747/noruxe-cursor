import axios from 'axios';

// Get API URL from environment or use default
const getApiUrl = () => {
  // Check for both environment variable names for backwards compatibility
  if (process.env.REACT_APP_BACKEND_URL) {
    return process.env.REACT_APP_BACKEND_URL + '/api';
  }
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  // For local development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'https://noruxe-cursor-1.onrender.com//api';
  }
  // For production (Render or similar), use environment variable or construct URL
  // The backend should be on a separate service URL
  if (window.location.hostname.includes('onrender.com')) {
    // Replace 'frontend' with 'backend' in the URL if using standard Render naming
    const backendUrl = window.location.hostname.replace('frontend', 'backend');
    return `${window.location.protocol}//${backendUrl}/api`;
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
