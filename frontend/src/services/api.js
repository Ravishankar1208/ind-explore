import axios from 'axios';
import { environment } from '../config/environment.js';

const api = axios.create({
  baseURL: environment.apiBaseUrl,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
