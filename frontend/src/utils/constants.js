/**
 * HTTP Status Codes and Error Messages
 */

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_TAKEN: 'Email already registered',
  VALIDATION_ERROR: 'Please check your input and try again',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to access this resource',
  NOT_FOUND: 'Resource not found',
  UNKNOWN_ERROR: 'An unknown error occurred',
};

export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  TIMEOUT: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000,
  STORAGE_KEY_TOKEN: 'token',
  STORAGE_KEY_USER: 'user',
};

export const BUG_SEVERITY = {
  Critical: 'Critical',
  High: 'High',
  Medium: 'Medium',
  Low: 'Low',
};

export const SEVERITY_COLORS = {
  Critical: '#FF6347',
  High: '#FF8C00',
  Medium: '#FFD700',
  Low: '#90EE90',
};

export const BUG_STATUS = {
  OPEN: 'Open',
  IN_REVIEW: 'In Review',
  CLOSED: 'Closed',
};

export const SUBMISSION_STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
};

export const REWARD_STATUS = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  COMPLETED: 'Completed',
  FAILED: 'Failed',
};

export const REWARD_STATUS_COLORS = {
  Pending: '#FFA500',
  Processing: '#4169E1',
  Completed: '#32CD32',
  Failed: '#FF6347',
};

export const REWARD_STATUS_LABELS = {
  Pending: 'Awaiting Review',
  Processing: 'Being Processed',
  Completed: 'Received',
  Failed: 'Payment Failed',
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 50,
};

export const getErrorMessage = (error) => {
  if (!error) return ERROR_MESSAGES.UNKNOWN_ERROR;

  // Network errors
  if (error.status === 'TIMEOUT') {
    return ERROR_MESSAGES.TIMEOUT;
  }

  if (error.status === 'NETWORK_ERROR') {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }

  // HTTP status codes
  switch (error.status) {
    case HTTP_STATUS.BAD_REQUEST:
      return error.message || ERROR_MESSAGES.VALIDATION_ERROR;
    case HTTP_STATUS.UNAUTHORIZED:
      return ERROR_MESSAGES.INVALID_CREDENTIALS;
    case HTTP_STATUS.FORBIDDEN:
      return ERROR_MESSAGES.UNAUTHORIZED;
    case HTTP_STATUS.CONFLICT:
      return ERROR_MESSAGES.EMAIL_TAKEN;
    case HTTP_STATUS.INTERNAL_SERVER_ERROR:
      return ERROR_MESSAGES.SERVER_ERROR;
    default:
      return error.message || ERROR_MESSAGES.UNKNOWN_ERROR;
  }
};
