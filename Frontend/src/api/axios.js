import axios from 'axios';

const api = axios.create({
  baseURL: 'https://ticket-booking-system-2-3em6.onrender.com/api', // For local development
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
