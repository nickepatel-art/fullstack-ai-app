// ============================================================
// services/api.js  –  Central Axios API configuration
// ============================================================
// All HTTP calls from React to the Flask backend go through
// this single file. That way, the base URL and error handling
// are configured in one place.
// ============================================================

import axios from 'axios';

// Read the API base URL from Vite environment variables, or
// fall back to the local Flask development server.
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---- Health Check ----
export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

// ---- Sentiment Analysis ----
export const analyzeSentiment = async (text) => {
  const response = await api.post('/sentiment', { text });
  return response.data;
};

// ---- Image Classification ----
export const classifyImage = async (formData) => {
  const response = await api.post('/classify', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// ---- Prediction History (CRUD) ----
export const getPredictions = async (params = {}) => {
  const response = await api.get('/predictions', { params });
  return response.data;
};

export const createPrediction = async (payload) => {
  const response = await api.post('/predictions', payload);
  return response.data;
};

export const deletePrediction = async (id) => {
  const response = await api.delete(`/predictions/${id}`);
  return response.data;
};

// ---- Dashboard Statistics ----
export const getStats = async () => {
  const response = await api.get('/stats');
  return response.data;
};

export default api;

