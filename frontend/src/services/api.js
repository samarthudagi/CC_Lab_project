import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.MODE === 'development' ? 'http://localhost:5000/api' : '/api',
  withCredentials: true, // This is crucial for sending/receiving cookies cross-port
});

export default api;
