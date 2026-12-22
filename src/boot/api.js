import axios from 'axios';
//import { STRINGS } from './utils/string'

//const URL_BASE = 'http://localhost:3000/'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.vialidad.peaje.com',
});

export default api;
