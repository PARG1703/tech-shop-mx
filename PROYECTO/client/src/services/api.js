import axios from 'axios';

// Si estamos en producción (Render), usamos '/api' (ruta relativa)
// Si estamos en local, usamos 'http://localhost:3000/api'
const API_URL = import.meta.env.PROD ? '/api' : 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});