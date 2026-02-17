
import React, { createContext, useState, useCallback, useEffect } from 'react';
import userService from '../services/userService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const cachedUser = userService.getCachedUser();
        const token = localStorage.getItem('token');

        if (cachedUser && token) {
          setUser(cachedUser);
          setIsAuthenticated(true);

          // Validate token in background
          const isValid = await userService.validateToken();
          if (!isValid) {
            handleLogout();
          }
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  
  const handleRegister = useCallback(async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await userService.registerUser(formData);

      if (result.success) {
        setUser(result.data);
        setIsAuthenticated(true);
        return {
          success: true,
          message: result.message,
          data: result.data
        };
      } else {
        setError(result.error);
        return {
          success: false,
          error: result.error,
          status: result.status
        };
      }
    } catch (err) {
      const errorMessage = err.message || 'Registration failed';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogin = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const result = await userService.loginUser(email, password);

      if (result.success) {
        setUser(result.data);
        setIsAuthenticated(true);
        return {
          success: true,
          message: result.message,
          data: result.data
        };
      } else {
        // Handle specific error statuses
        if (result.status === 401) {
          setError('Invalid email or password');
        } else {
          setError(result.error);
        }

        return {
          success: false,
          error: result.error,
          status: result.status
        };
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLogout = useCallback(() => {
    userService.logout();
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  const handleUpdateProfile = useCallback(async (updateData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await userService.updateUserProfile(updateData);

      if (result.success) {
        setUser(result.data);
        return {
          success: true,
          message: result.message,
          data: result.data
        };
      } else {
        setError(result.error);
        return {
          success: false,
          error: result.error,
          status: result.status
        };
      }
    } catch (err) {
      const errorMessage = err.message || 'Update failed';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await userService.getCurrentUserProfile();

      if (result.success) {
        setUser(result.data);
        setIsAuthenticated(true);
        return {
          success: true,
          data: result.data
        };
      } else {
        if (result.status === 401) {
          handleLogout();
        }
        setError(result.error);
        return {
          success: false,
          error: result.error
        };
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch profile';
      setError(errorMessage);
      return {
        success: false,
        error: errorMessage
      };
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    // State
    user,
    isAuthenticated,
    loading,
    error,

    // Methods
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    updateProfile: handleUpdateProfile,
    fetchProfile: handleFetchProfile,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};
