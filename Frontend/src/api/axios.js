import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // For local development
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
