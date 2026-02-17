import apiClient from './apiClient';

export const safeApiCall = async (apiCall, errorMessage = 'Operation failed') => {
  try {
    const result = await apiCall();
    return result;
  } catch (error) {
    console.error(errorMessage, error);
    return {
      success: false,
      error: error.message || errorMessage,
      data: null,
      status: error.status
    };
  }
};

export const isUserAuthenticated = () => {
  const token = apiClient.getToken();
  return !!token;
};

export const getAuthStatus = () => {
  const token = apiClient.getToken();
  const user = apiClient.getUser();

  return {
    isAuthenticated: !!token,
    token: token || null,
    user: user || null,
    hasToken: !!token,
    hasUser: !!user
  };
};

export const clearAuthData = () => {
  apiClient.clearToken();
};

export const storeAuthData = (token, user) => {
  if (token) {
    apiClient.setToken(token);
  }
  if (user) {
    apiClient.setUser(user);
  }
};

export const retryApiCall = async (apiCall, maxRetries = 3, initialDelay = 1000) => {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      lastError = error;

      // Don't retry on auth errors
      if (error.status === 401 || error.status === 403) {
        throw error;
      }

      // Wait before retrying (exponential backoff)
      if (i < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, i);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
};

export const handleApiError = (error) => {
  if (error.status === 401) {
    return 'Session expired. Please login again.';
  }

  if (error.status === 403) {
    return 'You do not have permission to perform this action.';
  }

  if (error.status === 404) {
    return 'The requested resource was not found.';
  }

  if (error.status === 409) {
    return 'This resource already exists.';
  }

  if (error.status === 'TIMEOUT') {
    return 'Request timed out. Please try again.';
  }

  if (error.status === 'NETWORK_ERROR') {
    return 'Network error. Please check your connection.';
  }

  return error.message || 'An unexpected error occurred.';
};

export const formatPaginationParams = (page = 1, limit = 10) => {
  return {
    page: Math.max(1, parseInt(page) || 1),
    limit: Math.min(limit, 100) // Cap at 100 items
  };
};

export const buildQueryString = (params = {}) => {
  const filtered = Object.entries(params)
    .filter(([, value]) => value != null && value !== '')
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');

  return filtered ? `?${filtered}` : '';
};

export const isValidJWT = (token) => {
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 3) return false;

  try {
    // Decode payload
    const decoded = JSON.parse(atob(parts[1]));
    
    // Check if token is not expired
    if (decoded.exp) {
      const now = Math.floor(Date.now() / 1000);
      return decoded.exp > now;
    }

    return true;
  } catch {
    return false;
  }
};

export const decodeJWT = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const decoded = JSON.parse(atob(parts[1]));
    return decoded;
  } catch {
    return null;
  }
};

export default {
  safeApiCall,
  isUserAuthenticated,
  getAuthStatus,
  clearAuthData,
  storeAuthData,
  retryApiCall,
  handleApiError,
  formatPaginationParams,
  buildQueryString,
  isValidJWT,
  decodeJWT
};
