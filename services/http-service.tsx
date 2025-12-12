'use client';

import axios, { AxiosError, AxiosInstance } from 'axios';

const url = process.env.NEXT_PUBLIC_API_BASE_URL || '';
const apiKey = process.env.NEXT_PUBLIC_API_KEY || '';

export const api: AxiosInstance = axios.create({
  baseURL: url,
  timeout: 5000,
});

//aggiunge la chiave API a ogni richiesta
api.interceptors.request.use((config) => {
  if (apiKey) {
    config.headers['x-api-key'] = apiKey;
  }
  return config;
});

// intercettore per gestire errori globalmente
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.error('Errore HTTP:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Nessuna risposta dal server');
    } else {
      console.error('Errore Axios:', error.message);
    }
    return Promise.reject(error);
  }
);
