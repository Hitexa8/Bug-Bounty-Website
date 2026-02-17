import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader } from 'lucide-react';
import { useBugService } from '../../hooks/useServices';

const RecentBugsCard = () => {
  const { getAllBugs } = useBugService();
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to safely extract string values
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
    const fetchBugs = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getAllBugs({ limit: 4 });
        if (result.success) {
          setBugs(result.data || []);
        } else {
          setError(result.error || 'Failed to load bugs');
        }
      } catch (err) {
        setError('An error occurred while loading bugs');
      } finally {
        setLoading(false);
      }
    };

    fetchBugs();
  }, [getAllBugs]);

  const severityColors = {
    Critical: 'badge-danger',
    High: 'badge-warning',
    Medium: 'badge-success',
    Low: 'badge-primary',
  };

  return (
    <div className="card-elevated">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">Recent Bugs</h3>
        <Link to="/bugs" className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-sm font-medium">
          View All
          <ArrowRight size={16} />
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <Loader size={24} className="text-blue-600 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-8">
          <p className="text-red-600">{error}</p>
        </div>
      ) : bugs.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600">No bugs found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bugs.map((bug) => (
            <Link
              key={bug.id}
              to={`/bugs/${bug.id}`}
              className="flex items-start justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">{getStringValue(bug.title)}</h4>
                <div className="flex items-center gap-2">
                  <span className={`badge ${severityColors[getStringValue(bug.severity)] || 'badge-primary'}`}>{getStringValue(bug.severity)}</span>
                  <span className="text-sm text-gray-600">${getValue(bug.bountyAmount)}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-600">{bug.submissionCount || bug.submissions?.length || 0} submissions</p>
                <p className="text-xs text-gray-500 mt-1">{getStringValue(bug.status)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentBugsCard;
