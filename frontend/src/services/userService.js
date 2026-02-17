
import apiClient from './apiClient';

const USER_ENDPOINTS = {
  REGISTER: '/users/register',
  LOGIN: '/users/login',
  PROFILE: '/users/profile',
  ALL_USERS: '/users/all',
  GET_USER: (userId) => `/users/${userId}`
};

class UserService {
  async registerUser(userData) {
    try {
      const response = await apiClient.post(USER_ENDPOINTS.REGISTER, userData, {
        includeAuth: false
      });

      // Store token and user data
      if (response.token) {
        apiClient.setToken(response.token);
      }
      if (response.user) {
        apiClient.setUser(response.user);
      }

      return {
        success: true,
        data: response.user,
        token: response.token,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: null,
        status: error.status
      };
    }
  }

  async loginUser(email, password) {
    try {
      const response = await apiClient.post(
        USER_ENDPOINTS.LOGIN,
        { email, password },
        { includeAuth: false }
      );

      // Store token and user data
      if (response.token) {
        apiClient.setToken(response.token);
      }
      if (response.user) {
        apiClient.setUser(response.user);
      }

      return {
        success: true,
        data: response.user,
        token: response.token,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: null,
        status: error.status
      };
    }
  }

  async getCurrentUserProfile() {
    try {
      const response = await apiClient.get(USER_ENDPOINTS.PROFILE);

      // Cache user data
      if (response.user) {
        apiClient.setUser(response.user);
      }

      return {
        success: true,
        data: response.user,
        message: response.message
      };
    } catch (error) {
      // If token is invalid, clear it
      if (error.status === 401) {
        apiClient.clearToken();
      }

      return {
        success: false,
        error: error.message,
        data: null,
        status: error.status
      };
    }
  }

  async updateUserProfile(updateData) {
    try {
      const response = await apiClient.put(USER_ENDPOINTS.PROFILE, updateData);

      // Update cached user data
      if (response.user) {
        apiClient.setUser(response.user);
      }

      return {
        success: true,
        data: response.user,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: null,
        status: error.status
      };
    }
  }

  async getAllUsers() {
    try {
      const response = await apiClient.get(USER_ENDPOINTS.ALL_USERS);

      return {
        success: true,
        data: response.users,
        count: response.count,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: [],
        count: 0,
        status: error.status
      };
    }
  }

  async getUserById(userId) {
    try {
      const response = await apiClient.get(USER_ENDPOINTS.GET_USER(userId));

      return {
        success: true,
        data: response.user,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: null,
        status: error.status
      };
    }
  }

  logout() {
    try {
      apiClient.clearToken();
      return {
        success: true,
        message: 'Logged out successfully'
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  isAuthenticated() {
    return !!apiClient.getToken();
  }

  getCachedUser() {
    return apiClient.getUser();
  }

  async validateToken() {
    if (!this.isAuthenticated()) {
      return false;
    }

    const result = await this.getCurrentUserProfile();
    return result.success;
  }
}

// Export singleton instance
const userService = new UserService();
export default userService;
