/**
 * API Client - Centralized HTTP client for all API requests
 * Handles:
 * - Base URL configuration
 * - Token management
 * - Request/response intercepting
 * - Error handling
 * - Request timeouts
 */

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';
const API_TIMEOUT = parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000;

class ApiClient {
  constructor(baseURL = API_BASE_URL, timeout = API_TIMEOUT) {
    this.baseURL = baseURL;
    this.timeout = timeout;
  }

  /**
   * Get the authorization header with JWT token
   */
  getAuthHeaders() {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  /**
   * Retrieve JWT token from localStorage
   */
  getToken() {
    try {
      return localStorage.getItem('token');
    } catch (error) {
      console.error('Error retrieving token:', error);
      return null;
    }
  }

  /**
   * Store JWT token in localStorage
   */
  setToken(token) {
    try {
      if (token) {
        localStorage.setItem('token', token);
      } else {
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Error storing token:', error);
    }
  }

  /**
   * Clear stored token (logout)
   */
  clearToken() {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Error clearing token:', error);
    }
  }

  /**
   * Store user data in localStorage
   */
  setUser(user) {
    try {
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    } catch (error) {
      console.error('Error storing user:', error);
    }
  }

  /**
   * Retrieve user data from localStorage
   */
  getUser() {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error retrieving user:', error);
      return null;
    }
  }

  /**
   * Create an abort controller with timeout
   */
  createAbortController() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    return { controller, timeoutId };
  }

  /**
   * Generic HTTP request method
   */
  async request(endpoint, options = {}) {
    const {
      method = 'GET',
      body = null,
      headers = {},
      includeAuth = true,
      formData = false
    } = options;

    const url = `${this.baseURL}${endpoint}`;
    const { controller, timeoutId } = this.createAbortController();

    try {
      // Prepare headers
      const requestHeaders = {
        ...headers,
        ...(includeAuth && this.getAuthHeaders())
      };

      // Don't set Content-Type for FormData - let browser set it
      if (!formData && !requestHeaders['Content-Type']) {
        requestHeaders['Content-Type'] = 'application/json';
      }

      // Prepare request config
      const config = {
        method,
        headers: requestHeaders,
        signal: controller.signal
      };

      // Add body if present
      if (body) {
        config.body = formData ? body : JSON.stringify(body);
      }

      // Make request
      const response = await fetch(url, config);
      clearTimeout(timeoutId);

      // Parse response
      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      // Handle non-successful responses
      if (!response.ok) {
        const error = new Error(data?.error || `HTTP Error: ${response.status}`);
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (error) {
      clearTimeout(timeoutId);

      // Handle timeout
      if (error.name === 'AbortError') {
        const timeoutError = new Error('Request timeout');
        timeoutError.status = 'TIMEOUT';
        throw timeoutError;
      }

      // Re-throw error
      throw error;
    }
  }

  /**
   * GET request
   */
  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  /**
   * POST request
   */
  post(endpoint, body = null, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', body });
  }

  /**
   * PUT request
   */
  put(endpoint, body = null, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', body });
  }

  /**
   * PATCH request
   */
  patch(endpoint, body = null, options = {}) {
    return this.request(endpoint, { ...options, method: 'PATCH', body });
  }

  /**
   * DELETE request
   */
  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }
}

// Export singleton instance
const apiClient = new ApiClient();
export default apiClient;
