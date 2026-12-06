const fallbackBaseUrl = import.meta.env.DEV
  ? 'http://localhost:50001'
  : window.location.origin;

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || fallbackBaseUrl).replace(/\/+$/, '');

export const API_PREFIX = `${API_BASE_URL}/api`;
export const UPLOADS_BASE_URL = `${API_BASE_URL}/uploads`;
