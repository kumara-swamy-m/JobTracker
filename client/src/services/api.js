import axios from 'axios';

const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Normalizes API and network errors into a consistent Error object with optional fieldErrors.
 */
const normalizeApiError = (error) => {
  if (error.response?.data) {
    const { message, data } = error.response.data;
    const normalized = new Error(message || 'Request failed. Please try again.');
    normalized.status = error.response.status;
    normalized.fieldErrors = Array.isArray(data?.errors) ? data.errors : [];
    return normalized;
  }

  if (error.request) {
    return new Error(
      'Unable to reach the server. Check that the backend API is running and accessible.'
    );
  }

  return new Error(error.message || 'An unexpected error occurred.');
};

export const fetchApplications = async ({ status = '', search = '', sort = '-appliedDate' } = {}) => {
  try {
    const params = {};
    if (status) params.status = status;
    if (search.trim()) params.search = search.trim();
    if (sort) params.sort = sort;

    const response = await apiClient.get('/applications', { params });
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const fetchApplicationStats = async () => {
  try {
    const response = await apiClient.get('/applications/stats');
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const fetchApplicationById = async (id) => {
  try {
    const response = await apiClient.get(`/applications/${id}`);
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const createApplication = async (payload) => {
  try {
    const response = await apiClient.post('/applications', payload);
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const updateApplication = async (id, payload) => {
  try {
    const response = await apiClient.put(`/applications/${id}`, payload);
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const deleteApplication = async (id) => {
  try {
    const response = await apiClient.delete(`/applications/${id}`);
    return response.data.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};
