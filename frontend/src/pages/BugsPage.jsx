import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, Loader, Lock } from 'lucide-react';
import { useBugService, useSubmissionService } from '../hooks/useServices';
import { useAuth } from '../context/AuthContext';
import { BUG_SEVERITY, BUG_STATUS } from '../utils/constants';

const BugsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getAllBugs, searchBugs } = useBugService();
  const { getMySubmissions } = useSubmissionService();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [bugs, setBugs] = useState([]);
  const [userSubmissions, setUserSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  // Helper function to safely extract values
  const getValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      return val.count || val.amount || val.name || val.label || val.value || val.text || 0;
    }
    return val || 0;
  };

  // Fetch user's submissions
  useEffect(() => {
    const fetchUserSubmissions = async () => {
      if (user?.id) {
        try {
          const result = await getMySubmissions();
          if (result.success) {
            setUserSubmissions(result.data || []);
          }
        } catch (err) {
          console.error('Error fetching user submissions:', err);
        }
      }
    };

    fetchUserSubmissions();
  }, [user?.id, getMySubmissions]);

  // Calculate personalized status for a bug
  const getPersonalizedBugStatus = (bug) => {
    // If bug is closed (has a winner), show "Closed" to everyone
    if (bug.winnerId || bug.status === 'Closed' || String(bug.status).toUpperCase() === 'CLOSED') {
      return 'Closed';
    }

    // If user is logged in, check their submission status
    if (user?.id) {
      const userSubmission = userSubmissions.find(s => String(s.bugId) === String(bug.id));
      
      if (userSubmission) {
        const submissionStatus = String(userSubmission.status).toUpperCase();
        if (submissionStatus === 'APPROVED') {
          return 'Closed'; // User's submission was approved
        } else if (submissionStatus === 'PENDING') {
          return 'In Review'; // User has a pending submission
        }
      }
    }

    // Otherwise show the original status
    return bug.status || 'Open';
  };

  // Check if user can submit for a bug
  const canUserSubmit = (bug) => {
    // Can't submit if bug is closed
    if (bug.winnerId || bug.status === 'Closed' || String(bug.status).toUpperCase() === 'CLOSED') {
      return false;
    }

    // Can't submit if user already submitted
    if (user?.id) {
      const userSubmission = userSubmissions.find(s => String(s.bugId) === String(bug.id));
      if (userSubmission) {
        return false; // User already has a submission for this bug
      }
    }

    return true;
  };

  // Fetch bugs on component mount or when filters change
  useEffect(() => {
    const fetchBugs = async () => {
      setLoading(true);
      setError(null);
      try {
        const filters = {};
        if (selectedSeverity !== 'All') {
          filters.severity = selectedSeverity.toUpperCase();
        }
        if (selectedStatus !== 'All') {
          filters.status = selectedStatus; // Send as-is: 'Open', 'In Review', or 'Closed'
        }
        filters.page = page;
        filters.limit = 10;

        let result;
        if (searchQuery.trim()) {
          result = await searchBugs({ keyword: searchQuery });
        } else {
          result = await getAllBugs(filters);
        }

        if (result.success) {
          setBugs(result.data || []);
        } else {
          setError(result.error || 'Failed to load bugs');
          setBugs([]);
        }
      } catch (err) {
        setError('An error occurred while loading bugs');
        setBugs([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(() => {
      fetchBugs();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, selectedSeverity, selectedStatus, page, getAllBugs, searchBugs]);

  const getSeverityBadgeColor = (severity) => {
    const severityValue = typeof severity === 'object' ? severity?.name || severity?.label : severity;
    const severityMap = {
      'Critical': 'badge-danger',
      'CRITICAL': 'badge-danger',
      'High': 'badge-warning',
      'HIGH': 'badge-warning',
      'Medium': 'badge-success',
      'MEDIUM': 'badge-success',
      'Low': 'badge-primary',
      'LOW': 'badge-primary'
    };
    return severityMap[severityValue?.toUpperCase()] || 'badge-primary';
  };

  const getStatusColor = (status) => {
    const statusValue = typeof status === 'object' ? status?.status : status;
    const statusMap = {
      'OPEN': 'bg-green-50 border-green-200',
      'Open': 'bg-green-50 border-green-200',
      'IN_REVIEW': 'bg-yellow-50 border-yellow-200',
      'In Review': 'bg-yellow-50 border-yellow-200',
      'CLOSED': 'bg-gray-50 border-gray-200',
      'Closed': 'bg-gray-50 border-gray-200'
    };
    return statusMap[statusValue?.toUpperCase()] || 'bg-gray-50 border-gray-200';
  };

  // Use only real data from API, don't fallback to mock data
  const displayBugs = bugs;
  const filteredBugs = displayBugs;

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bugs</h1>
          <p className="text-gray-600">Find and fix security vulnerabilities. Earn bounties!</p>
        </div>

        {/* Search and Filters */}
        <div className="card-elevated mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search bugs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field pl-10"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Severity Filter */}
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="input-field"
              disabled={loading}
            >
              <option>All Severities</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="input-field"
              disabled={loading}
            >
              <option>All Status</option>
              <option>Open</option>
              <option>In Review</option>
              <option>Closed</option>
            </select>
          </div>

          <p className="text-sm text-gray-600">
            {loading ? 'Loading...' : `Found ${filteredBugs.length} bugs`}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="card-elevated mb-8 border-l-4 border-red-500 bg-red-50">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="card-elevated text-center py-12">
            <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
            <p className="text-gray-600">Loading bugs...</p>
          </div>
        )}

        {/* Bugs Grid */}
        {!loading && (
          <div className="space-y-4">
            {filteredBugs.length > 0 ? (
              filteredBugs.map((bug) => (
                <div
                  key={bug.id}
                  onClick={() => navigate(`/bugs/${bug.id}`)}
                  className={`card-elevated border ${getStatusColor(bug.status)} hover:shadow-lg transition cursor-pointer`}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 flex-1">{typeof bug.title === 'object' ? (bug.title?.name || bug.title?.text || '') : (bug.title || '')}</h3>
                        <span className={`badge ${getSeverityBadgeColor(bug.severity)} whitespace-nowrap`}>
                          {typeof bug.severity === 'object' ? (bug.severity?.name || bug.severity?.label || 'N/A') : (bug.severity || 'N/A')}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{typeof bug.description === 'object' ? (bug.description?.text || bug.description?.name || '') : (bug.description || '')}</p>
                      <div className="flex items-center gap-4 flex-wrap">
                        <span className="text-sm text-gray-600">
                          <span className="font-semibold text-gray-900">${getValue(bug.bountyAmount) || 0}</span> bounty
                        </span>
                        <span className="text-sm text-gray-600">
                          <span className="font-semibold text-gray-900">{getValue(bug.submissionCount || bug.submissions?.length || 0)}</span> submissions
                        </span>
                        {bug.company && (
                          <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">
                            {typeof bug.company === 'object' ? (bug.company?.name || bug.company?.title || '') : bug.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${
                        getPersonalizedBugStatus(bug) === 'Open' ? 'text-green-600' :
                        getPersonalizedBugStatus(bug) === 'In Review' ? 'text-yellow-600' :
                        'text-gray-600'
                      }`}>
                        {getPersonalizedBugStatus(bug)}
                      </p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!user?.id) {
                            navigate('/auth');
                          } else {
                            navigate(`/bugs/${bug.id}`);
                          }
                        }}
                        disabled={!canUserSubmit(bug)}
                        className={`btn-sm mt-4 flex items-center justify-center gap-2 ${
                          canUserSubmit(bug) ? 'btn-primary' : 'btn-secondary opacity-50 cursor-not-allowed'
                        }`}
                      >
                        {!user?.id ? (
                          <>
                            <Lock size={14} />
                            Login to Submit
                          </>
                        ) : !canUserSubmit(bug) ? (
                          'Already Submitted'
                        ) : (
                          'Submit Fix'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="card-elevated text-center py-12">
                <p className="text-gray-600 text-lg">No bugs found matching your criteria</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BugsPage;
