/**
 * API service functions for each resource type.
 * All calls use the configured axios instance from api.js.
 */
import api from './api';

// ─── Solutions ───────────────────────────────────────────────────────────────
export const fetchSolutions = () => api.get('/api/solutions');
export const fetchSolutionBySlug = (slug) => api.get(`/api/solutions/${slug}`);

// ─── Products ────────────────────────────────────────────────────────────────
export const fetchProducts = () => api.get('/api/products');
export const fetchProductBySlug = (slug) => api.get(`/api/products/${slug}`);

// ─── News ─────────────────────────────────────────────────────────────────────
export const fetchNews = () => api.get('/api/news');
export const fetchNewsBySlug = (slug) => api.get(`/api/news/${slug}`);

// ─── Resources ───────────────────────────────────────────────────────────────
export const fetchResources = () => api.get('/api/resources');

// ─── Contact ─────────────────────────────────────────────────────────────────
export const submitContactForm = (formData) => api.post('/api/contact', formData);
