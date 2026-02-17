import apiClient from './apiClient';

const REWARD_ENDPOINTS = {
  GET_MY_REWARDS: '/rewards/user/my-rewards',
  GET_BY_ID: (id) => `/rewards/${id}`,
  GET_SUMMARY: '/rewards/user/summary',
  GET_PENDING: '/rewards/admin/pending',
  UPDATE_STATUS: (id) => `/rewards/${id}`
};

class RewardService {
  async getMyRewards(filters = {}) {
    try {
      const { status, page = 1, limit = 10 } = filters;

      const params = new URLSearchParams({
        page,
        limit,
        ...(status && { status })
      });

      const response = await apiClient.get(
        `${REWARD_ENDPOINTS.GET_MY_REWARDS}?${params}`
      );

      return {
        success: true,
        data: response.rewards,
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
        error: error.message || 'Failed to fetch rewards',
        data: [],
        status: error.status
      };
    }
  }

  async getRewardById(rewardId) {
    try {
      const response = await apiClient.get(
        REWARD_ENDPOINTS.GET_BY_ID(rewardId)
      );

      return {
        success: true,
        data: response.reward,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch reward',
        data: null,
        status: error.status
      };
    }
  }

  async getRewardSummary() {
    try {
      const response = await apiClient.get(REWARD_ENDPOINTS.GET_SUMMARY);

      return {
        success: true,
        data: response.summary,
        message: response.message
      };
    } catch (error) {
      // If token is invalid, clear it
      if (error.status === 401) {
        apiClient.clearToken();
      }

      return {
        success: false,
        error: error.message || 'Failed to fetch summary',
        data: null,
        status: error.status
      };
    }
  }
  async getPendingRewards() {
    try {
      const response = await apiClient.get(REWARD_ENDPOINTS.GET_PENDING);

      return {
        success: true,
        data: response.rewards,
        count: response.count,
        message: response.message
      };
    } catch (error) {
      // Handle unauthorized or forbidden access
      if (error.status === 401) {
        apiClient.clearToken();
      }

      return {
        success: false,
        error: error.message || 'Failed to fetch pending rewards',
        data: [],
        status: error.status
      };
    }
  }

  async updateRewardStatus(rewardId, updateData) {
    try {
      const response = await apiClient.put(
        REWARD_ENDPOINTS.UPDATE_STATUS(rewardId),
        updateData
      );

      return {
        success: true,
        data: response.reward,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update reward',
        data: null,
        status: error.status
      };
    }
  }

  async getRewardsByStatus(status) {
    return this.getMyRewards({ status });
  }

  async getPendingUserRewards() {
    return this.getRewardsByStatus('Pending');
  }

  async getCompletedRewards() {
    return this.getRewardsByStatus('Completed');
  }

  async getProcessingRewards() {
    return this.getRewardsByStatus('Processing');
  }

  async getFailedRewards() {
    return this.getRewardsByStatus('Failed');
  }

  async markAsProcessing(rewardId, paymentDetails = {}) {
    return this.updateRewardStatus(rewardId, {
      status: 'Processing',
      ...paymentDetails
    });
  }

  async markAsCompleted(rewardId, paymentDetails = {}) {
    return this.updateRewardStatus(rewardId, {
      status: 'Completed',
      ...paymentDetails
    });
  }

  async markAsFailed(rewardId, reason = '') {
    return this.updateRewardStatus(rewardId, {
      status: 'Failed',
      notes: reason
    });
  }

  getStatusColor(status) {
    const colors = {
      'Pending': '#FFA500',
      'Processing': '#4169E1',
      'Completed': '#32CD32',
      'Failed': '#FF6347'
    };
    return colors[status] || '#808080';
  }

  getStatusLabel(status) {
    const labels = {
      'Pending': 'Awaiting Review',
      'Processing': 'Being Processed',
      'Completed': 'Received',
      'Failed': 'Payment Failed'
    };
    return labels[status] || status;
  }

  calculateTotalEarnings(rewards = []) {
    return rewards.reduce((total, reward) => total + parseFloat(reward.amount || 0), 0);
  }

  calculateTotalCompleted(rewards = []) {
    const completed = rewards.filter(r => r.status === 'Completed');
    return this.calculateTotalEarnings(completed);
  }

  calculateTotalPending(rewards = []) {
    const pending = rewards.filter(r => r.status === 'Pending' || r.status === 'Processing');
    return this.calculateTotalEarnings(pending);
  }
}

// Export singleton instance
const rewardService = new RewardService();
export default rewardService;
