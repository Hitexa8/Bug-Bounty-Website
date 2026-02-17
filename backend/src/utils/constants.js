// User roles
const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};

// Bug status
const BUG_STATUS = {
  OPEN: 'Open',
  IN_REVIEW: 'In Review',
  CLOSED: 'Closed'
};

// Bug severity levels
const SEVERITY_LEVELS = {
  Low: 'Low',
  Medium: 'Medium',
  High: 'High',
  Critical: 'Critical'
};

// Submission status
const SUBMISSION_STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
};

// Reward status
const REWARD_STATUS = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  COMPLETED: 'Completed',
  FAILED: 'Failed'
};

// Pagination defaults
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

// API response messages
const API_MESSAGES = {
  SUCCESS: 'Operation successful',
  ERROR: 'Operation failed',
  CREATED: 'Resource created successfully',
  UPDATED: 'Resource updated successfully',
  DELETED: 'Resource deleted successfully',
  NOT_FOUND: 'Resource not found',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  CONFLICT: 'Resource conflict'
};

module.exports = {
  USER_ROLES,
  BUG_STATUS,
  SEVERITY_LEVELS,
  SUBMISSION_STATUS,
  REWARD_STATUS,
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  MAX_LIMIT,
  API_MESSAGES
};
