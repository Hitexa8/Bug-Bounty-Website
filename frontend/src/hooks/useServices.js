import { useCallback } from 'react';
import bugService from '../services/bugService';
import submissionService from '../services/submissionService';
import rewardService from '../services/rewardService';
import userService from '../services/userService';

export const useBugService = () => {
  const createBug = useCallback((bugData) => bugService.createBug(bugData), []);
  const getAllBugs = useCallback((filters) => bugService.getAllBugs(filters), []);
  const getBugById = useCallback((bugId) => bugService.getBugById(bugId), []);
  const updateBug = useCallback((bugId, data) => bugService.updateBug(bugId, data), []);
  const deleteBug = useCallback((bugId) => bugService.deleteBug(bugId), []);
  const getMyBugs = useCallback(() => bugService.getMyBugs(), []);
  const searchBugs = useCallback((params) => bugService.searchBugs(params), []);
  const filterBugs = useCallback((filters) => bugService.filterBugs(filters), []);
  const getBugsBySeverity = useCallback((severity) => bugService.getBugsBySeverity(severity), []);
  const getBugsByStatus = useCallback((status) => bugService.getBugsByStatus(status), []);
  const getBugsByCategory = useCallback((category) => bugService.getBugsByCategory(category), []);

  return {
    createBug,
    getAllBugs,
    getBugById,
    updateBug,
    deleteBug,
    getMyBugs,
    searchBugs,
    filterBugs,
    getBugsBySeverity,
    getBugsByStatus,
    getBugsByCategory
  };
};

export const useSubmissionService = () => {
  const createSubmission = useCallback((data) => submissionService.createSubmission(data), []);
  const getSubmissionById = useCallback((id) => submissionService.getSubmissionById(id), []);
  const getSubmissionsByBug = useCallback((bugId) => submissionService.getSubmissionsByBug(bugId), []);
  const getMySubmissions = useCallback(() => submissionService.getMySubmissions(), []);
  const updateSubmission = useCallback((id, data) => submissionService.updateSubmission(id, data), []);
  const deleteSubmission = useCallback((id) => submissionService.deleteSubmission(id), []);
  const approveSubmission = useCallback((id, data) => submissionService.approveSubmission(id, data), []);
  const rejectSubmission = useCallback((id, data) => submissionService.rejectSubmission(id, data), []);
  const getPendingSubmissions = useCallback((submissions) => submissionService.getPendingSubmissions(submissions), []);
  const getApprovedSubmissions = useCallback((submissions) => submissionService.getApprovedSubmissions(submissions), []);
  const getRejectedSubmissions = useCallback((submissions) => submissionService.getRejectedSubmissions(submissions), []);

  return {
    createSubmission,
    getSubmissionById,
    getSubmissionsByBug,
    getMySubmissions,
    updateSubmission,
    deleteSubmission,
    approveSubmission,
    rejectSubmission,
    getPendingSubmissions,
    getApprovedSubmissions,
    getRejectedSubmissions
  };
};

export const useRewardService = () => {
  const getMyRewards = useCallback((filters) => rewardService.getMyRewards(filters), []);
  const getRewardById = useCallback((id) => rewardService.getRewardById(id), []);
  const getRewardSummary = useCallback(() => rewardService.getRewardSummary(), []);
  const getPendingRewards = useCallback(() => rewardService.getPendingRewards(), []);
  const updateRewardStatus = useCallback((id, data) => rewardService.updateRewardStatus(id, data), []);
  const getRewardsByStatus = useCallback((status) => rewardService.getRewardsByStatus(status), []);
  const getPendingUserRewards = useCallback(() => rewardService.getPendingUserRewards(), []);
  const getCompletedRewards = useCallback(() => rewardService.getCompletedRewards(), []);
  const getProcessingRewards = useCallback(() => rewardService.getProcessingRewards(), []);
  const getFailedRewards = useCallback(() => rewardService.getFailedRewards(), []);
  const markAsProcessing = useCallback((id, details) => rewardService.markAsProcessing(id, details), []);
  const markAsCompleted = useCallback((id, details) => rewardService.markAsCompleted(id, details), []);
  const markAsFailed = useCallback((id, reason) => rewardService.markAsFailed(id, reason), []);
  const getStatusColor = useCallback((status) => rewardService.getStatusColor(status), []);
  const getStatusLabel = useCallback((status) => rewardService.getStatusLabel(status), []);
  const calculateTotalEarnings = useCallback((rewards) => rewardService.calculateTotalEarnings(rewards), []);
  const calculateTotalCompleted = useCallback((rewards) => rewardService.calculateTotalCompleted(rewards), []);
  const calculateTotalPending = useCallback((rewards) => rewardService.calculateTotalPending(rewards), []);

  return {
    getMyRewards,
    getRewardById,
    getRewardSummary,
    getPendingRewards,
    updateRewardStatus,
    getRewardsByStatus,
    getPendingUserRewards,
    getCompletedRewards,
    getProcessingRewards,
    getFailedRewards,
    markAsProcessing,
    markAsCompleted,
    markAsFailed,
    getStatusColor,
    getStatusLabel,
    calculateTotalEarnings,
    calculateTotalCompleted,
    calculateTotalPending
  };
};

export const useUserService = () => {
  const registerUser = useCallback((data) => userService.registerUser(data), []);
  const loginUser = useCallback((email, password) => userService.loginUser(email, password), []);
  const getCurrentUserProfile = useCallback(() => userService.getCurrentUserProfile(), []);
  const updateUserProfile = useCallback((data) => userService.updateUserProfile(data), []);
  const getAllUsers = useCallback(() => userService.getAllUsers(), []);
  const getUserById = useCallback((id) => userService.getUserById(id), []);
  const logout = useCallback(() => userService.logout(), []);
  const isAuthenticated = useCallback(() => userService.isAuthenticated(), []);

  return {
    registerUser,
    loginUser,
    getCurrentUserProfile,
    updateUserProfile,
    getAllUsers,
    getUserById,
    logout,
    isAuthenticated
  };
};

export const useServices = () => {
  return {
    bugs: useBugService(),
    submissions: useSubmissionService(),
    rewards: useRewardService(),
    users: useUserService()
  };
};
