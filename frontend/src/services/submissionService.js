import apiClient from './apiClient';

const SUBMISSION_ENDPOINTS = {
  CREATE: '/submissions',
  GET_BY_ID: (id) => `/submissions/${id}`,
  GET_BY_BUG: (bugId) => `/submissions/bug/${bugId}`,
  GET_MY_SUBMISSIONS: '/submissions/user/my-submissions',
  UPDATE: (id) => `/submissions/${id}`,
  DELETE: (id) => `/submissions/${id}`,
  APPROVE: (id) => `/submissions/${id}/approve`,
  REJECT: (id) => `/submissions/${id}/reject`
};

class SubmissionService {
  async createSubmission(submissionData) {
    try {
      const response = await apiClient.post(SUBMISSION_ENDPOINTS.CREATE, submissionData);

      return {
        success: true,
        data: response.submission,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create submission',
        data: null,
        status: error.status
      };
    }
  }

  async getSubmissionById(submissionId) {
    try {
      const response = await apiClient.get(
        SUBMISSION_ENDPOINTS.GET_BY_ID(submissionId),
        { includeAuth: false }
      );

      return {
        success: true,
        data: response.submission,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch submission',
        data: null,
        status: error.status
      };
    }
  }

  async getSubmissionsByBug(bugId) {
    try {
      const response = await apiClient.get(
        SUBMISSION_ENDPOINTS.GET_BY_BUG(bugId),
        { includeAuth: false }
      );

      return {
        success: true,
        data: response.submissions,
        count: response.count,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch submissions',
        data: [],
        status: error.status
      };
    }
  }

  async getMySubmissions() {
    try {
      const response = await apiClient.get(SUBMISSION_ENDPOINTS.GET_MY_SUBMISSIONS);

      return {
        success: true,
        data: response.submissions,
        count: response.count,
        message: response.message
      };
    } catch (error) {
      // If token is invalid, clear it
      if (error.status === 401) {
        apiClient.clearToken();
      }

      return {
        success: false,
        error: error.message || 'Failed to fetch your submissions',
        data: [],
        status: error.status
      };
    }
  }

  async updateSubmission(submissionId, updateData) {
    try {
      const response = await apiClient.put(
        SUBMISSION_ENDPOINTS.UPDATE(submissionId),
        updateData
      );

      return {
        success: true,
        data: response.submission,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update submission',
        data: null,
        status: error.status
      };
    }
  }

  async deleteSubmission(submissionId) {
    try {
      const response = await apiClient.delete(
        SUBMISSION_ENDPOINTS.DELETE(submissionId)
      );

      return {
        success: true,
        message: response.message,
        submissionId: response.submissionId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete submission',
        status: error.status
      };
    }
  }

  async approveSubmission(submissionId, approvalData = {}) {
    try {
      const response = await apiClient.post(
        SUBMISSION_ENDPOINTS.APPROVE(submissionId),
        approvalData
      );

      return {
        success: true,
        submission: response.submission,
        reward: response.reward,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to approve submission',
        status: error.status
      };
    }
  }

  async rejectSubmission(submissionId, rejectionData = {}) {
    try {
      const response = await apiClient.post(
        SUBMISSION_ENDPOINTS.REJECT(submissionId),
        rejectionData
      );

      return {
        success: true,
        data: response.submission,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to reject submission',
        data: null,
        status: error.status
      };
    }
  }

  getSubmissionsByStatus(status, submissions = []) {
    return submissions.filter(s => s.status === status);
  }

  getPendingSubmissions(submissions = []) {
    return this.getSubmissionsByStatus('Pending', submissions);
  }

  getApprovedSubmissions(submissions = []) {
    return this.getSubmissionsByStatus('Approved', submissions);
  }

  getRejectedSubmissions(submissions = []) {
    return this.getSubmissionsByStatus('Rejected', submissions);
  }
}

// Export singleton instance
const submissionService = new SubmissionService();
export default submissionService;
