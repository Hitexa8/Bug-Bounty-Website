import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, XCircle, Filter, Loader, Info, AlertCircle } from 'lucide-react';
import { useSubmissionService } from '../hooks/useServices';

const SubmissionsPage = () => {
  const { getMySubmissions } = useSubmissionService();
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper functions to safely extract values
  const getStringValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      return val.name || val.label || val.value || val.text || '';
    }
    return String(val || '');
  };

  const getValue = (val) => {
    if (typeof val === 'object' && val !== null) {
      return val.count || val.amount || val.name || val.label || val.value || val.text || 0;
    }
    return val || 0;
  };

  useEffect(() => {
    const fetchSubmissions = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getMySubmissions();
        if (result.success) {
          setSubmissions(result.data || []);
        } else {
          setError(result.error || 'Failed to load submissions');
        }
      } catch (err) {
        setError('An error occurred while loading submissions');
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [getMySubmissions]);

  const statusIcons = {
    APPROVED: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    Approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    PENDING: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    Pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    REJECTED: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
    Rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' }
  };

  const getStatusLabel = (status) => {
    if (typeof status === 'object') {
      return status?.status || status?.name || 'Pending';
    }
    return status || 'Pending';
  };

  const normalizeStatus = (status) => {
    const label = getStatusLabel(status);
    const upperLabel = label?.toUpperCase();
    if (upperLabel === 'APPROVED') return 'Approved';
    if (upperLabel === 'REJECTED') return 'Rejected';
    if (upperLabel === 'PENDING') return 'Pending';
    return label;
  };

  // Calculate stats from actual submissions
  const stats = {
    approved: submissions.filter(s => normalizeStatus(s.status) === 'Approved').length,
    pending: submissions.filter(s => normalizeStatus(s.status) === 'Pending').length,
    rejected: submissions.filter(s => normalizeStatus(s.status) === 'Rejected').length,
    totalEarned: submissions
      .filter(s => normalizeStatus(s.status) === 'Approved')
      .reduce((sum, s) => sum + getValue(s.bug?.bountyAmount || 0), 0)
  };

  const getSubmissionValue = (submission, key) => {
    const val = submission[key];
    if (typeof val === 'object' && val !== null) {
      return val.name || val.label || val.value || val.text || String(val);
    }
    return val;
  };

  const filteredSubmissions = submissions.filter(sub => {
    const normalizedStatus = normalizeStatus(sub.status);
    if (selectedStatus === 'All') return true;
    return normalizedStatus === selectedStatus;
  });

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Submissions</h1>
          <p className="text-gray-600">Track all your vulnerability submissions and their status</p>
        </div>

        {/* Info Banner */}
        <div className="card-elevated border-l-4 border-blue-500 bg-blue-50 mb-8">
          <div className="flex gap-3 items-start">
            <Info size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">How to approve submissions?</h3>
              <p className="text-blue-800 text-sm">
                This page shows <strong>submissions you submitted</strong> (fixes/reports you've contributed). You can only <strong>approve submissions for bugs you created</strong>. 
                To approve submissions, go to the bug's detail page and review all submissions for that bug in the "Review Submissions" section.
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle size={24} className="text-green-600" />
              <h3 className="font-semibold text-gray-700">Approved</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.approved}</p>
            <p className="text-sm text-green-600 mt-2">+${stats.totalEarned.toLocaleString()} earned</p>
          </div>

          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-3">
              <Clock size={24} className="text-yellow-600" />
              <h3 className="font-semibold text-gray-700">Pending</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
            <p className="text-sm text-yellow-600 mt-2">Awaiting review</p>
          </div>

          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-3">
              <XCircle size={24} className="text-red-600" />
              <h3 className="font-semibold text-gray-700">Rejected</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.rejected}</p>
            <p className="text-sm text-red-600 mt-2">Review feedback</p>
          </div>
        </div>

        {/* Filter */}
        <div className="card-elevated mb-6">
          <div className="flex items-center gap-4">
            <Filter size={18} className="text-gray-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="input-field"
            >
              <option>All Statuses</option>
              <option>Approved</option>
              <option>Pending</option>
              <option>Rejected</option>
            </select>
          </div>
        </div>

        {/* Submissions List */}
        {!loading && error && (
          <div className="card-elevated border-l-4 border-red-500 bg-red-50">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        {loading && (
          <div className="card-elevated text-center py-12">
            <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
            <p className="text-gray-600">Loading submissions...</p>
          </div>
        )}

        {!loading && filteredSubmissions.length === 0 && (
          <div className="card-elevated text-center py-12">
            <p className="text-gray-600">No submissions found</p>
          </div>
        )}

        {!loading && filteredSubmissions.length > 0 && (
        <div className="space-y-4">
          {filteredSubmissions.map((submission) => {
            const normalizedStatus = normalizeStatus(submission.status);
            const statusConfig = statusIcons[normalizedStatus] || statusIcons['Pending'];
            const StatusIcon = statusConfig?.icon || Clock;

            return (
              <div key={submission.id} className={`card-elevated ${statusConfig?.bg || 'bg-yellow-50'} border`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4 flex-1">
                    <StatusIcon size={24} className={statusConfig?.color || 'text-yellow-600'} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">
                        From: 
                        {submission.bug?.id || submission.bugId ? (
                          <Link 
                            to={`/bugs/${submission.bug?.id || submission.bugId}`}
                            className="font-semibold text-primary-600 hover:text-primary-700 hover:underline ml-1"
                          >
                            {getStringValue(submission.bug?.title || submission.bugTitle || 'Bug')}
                          </Link>
                        ) : (
                          <span className="font-semibold ml-1">{getStringValue(submission.bug?.title || submission.bugTitle || 'Bug')}</span>
                        )}
                      </p>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{getStringValue(submission.description || submission.title || 'Submission')}</h3>
                      <div className="flex items-center gap-4 flex-wrap">
                        <span className="text-sm text-gray-600">Status: <span className="font-semibold">{normalizedStatus}</span></span>
                        <span className="text-sm text-gray-600">{getStringValue(submission.createdAt || submission.date || 'N/A')}</span>
                        {submission.severity && (
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {getStringValue(submission.severity)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {normalizedStatus === 'Approved' && (
                    <div className="text-right">
                      <p className="text-3xl font-bold text-green-600">${getValue(submission.bug?.bountyAmount || 0)}</p>
                      <p className="text-sm text-gray-600">earned</p>
                    </div>
                  )}
                  {normalizedStatus === 'Pending' && (
                    <div className="text-right">
                      <p className="text-sm text-yellow-600 font-medium">Reviewing...</p>
                    </div>
                  )}
                  {normalizedStatus === 'Rejected' && (
                    <div className="text-right">
                      <button className="text-red-600 hover:text-red-700 underline">
                        View Feedback
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionsPage;
