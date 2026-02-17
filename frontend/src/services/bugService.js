import apiClient from './apiClient';

const BUG_ENDPOINTS = {
  CREATE: '/bugs',
  GET_ALL: '/bugs',
  GET_BY_ID: (id) => `/bugs/${id}`,
  UPDATE: (id) => `/bugs/${id}`,
  DELETE: (id) => `/bugs/${id}`,
  GET_MY_BUGS: '/bugs/my-bugs',
  SEARCH: '/bugs/search'
};

class BugService {
  async createBug(bugData) {
    try {
      const response = await apiClient.post(BUG_ENDPOINTS.CREATE, bugData);

      return {
        success: true,
        data: response.bug,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to create bug',
        data: null,
        status: error.status
      };
    }
  }

  async getAllBugs(filters = {}) {
    try {
      const { page = 1, limit = 10, status, severity, category } = filters;

      const params = new URLSearchParams({
        page,
        limit,
        ...(status && { status }),
        ...(severity && { severity }),
        ...(category && { category })
      });

      const response = await apiClient.get(
        `${BUG_ENDPOINTS.GET_ALL}?${params}`,
        { includeAuth: false }
      );

      return {
        success: true,
        data: response.bugs,
        totalBugs: response.totalBugs,
        totalPages: response.totalPages,
        currentPage: response.currentPage,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch bugs',
        data: [],
        status: error.status
      };
    }
  }

  async getBugById(bugId) {
    try {
      const response = await apiClient.get(
        BUG_ENDPOINTS.GET_BY_ID(bugId),
        { includeAuth: false }
      );

      return {
        success: true,
        data: response.bug,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to fetch bug',
        data: null,
        status: error.status
      };
    }
  }

  async updateBug(bugId, updateData) {
    try {
      const response = await apiClient.put(
        BUG_ENDPOINTS.UPDATE(bugId),
        updateData
      );

      return {
        success: true,
        data: response.bug,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to update bug',
        data: null,
        status: error.status
      };
    }
  }

  async deleteBug(bugId) {
    try {
      const response = await apiClient.delete(
        BUG_ENDPOINTS.DELETE(bugId)
      );

      return {
        success: true,
        message: response.message,
        bugId: response.bugId
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Failed to delete bug',
        status: error.status
      };
    }
  }

  async getMyBugs() {
    try {
      const response = await apiClient.get(BUG_ENDPOINTS.GET_MY_BUGS);

      return {
        success: true,
        data: response.bugs,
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
        error: error.message || 'Failed to fetch your bugs',
        data: [],
        status: error.status
      };
    }
  }

  async searchBugs(searchParams = {}) {
    try {
      const { keyword, minBounty, maxBounty } = searchParams;

      if (!keyword) {
        return {
          success: false,
          error: 'Keyword is required',
          data: []
        };
      }

      const params = new URLSearchParams({
        keyword,
        ...(minBounty && { minBounty }),
        ...(maxBounty && { maxBounty })
      });

      const response = await apiClient.get(
        `${BUG_ENDPOINTS.SEARCH}?${params}`,
        { includeAuth: false }
      );

      return {
        success: true,
        data: response.bugs,
        count: response.count,
        message: response.message
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Search failed',
        data: [],
        status: error.status
      };
    }
  }

  async filterBugs(filters) {
    return this.getAllBugs(filters);
  }

  async getBugsBySeverity(severity) {
    return this.getAllBugs({ severity });
  }

  async getBugsByStatus(status) {
    return this.getAllBugs({ status });
  }

  async getBugsByCategory(category) {
    return this.getAllBugs({ category });
  }
}

// Export singleton instance
const bugService = new BugService();
export default bugService;
