import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

const RecentSubmissionsCard = () => {
  const submissions = [
    {
      id: 1,
      title: 'XSS in Search',
      status: 'Approved',
      reward: 1500,
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'API Rate Limit',
      status: 'Pending',
      reward: 1200,
      date: '1 week ago'
    },
    {
      id: 3,
      title: 'SQL Injection',
      status: 'Rejected',
      reward: 0,
      date: '2 weeks ago'
    },
    {
      id: 4,
      title: 'CSRF Token Missing',
      status: 'Approved',
      reward: 500,
      date: '3 weeks ago'
    }
  ];

  const statusIcons = {
    Approved: { icon: CheckCircle, color: 'text-green-600' },
    Pending: { icon: Clock, color: 'text-yellow-600' },
    Rejected: { icon: AlertCircle, color: 'text-red-600' }
  };

  return (
    <div className="card-elevated">
      <h3 className="text-xl font-bold mb-6">Recent Submissions</h3>

      <div className="space-y-4">
        {submissions.map((submission) => {
          const statusConfig = statusIcons[submission.status];
          const StatusIcon = statusConfig.icon;

          return (
            <div key={submission.id} className="pb-4 border-b border-gray-200 last:border-0">
              <div className="flex items-start gap-3">
                <StatusIcon size={20} className={statusConfig.color} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">{submission.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{submission.date}</p>
                </div>
              </div>
              {submission.status === 'Approved' && (
                <p className="text-sm font-bold text-green-600 mt-2">+${submission.reward}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentSubmissionsCard;
