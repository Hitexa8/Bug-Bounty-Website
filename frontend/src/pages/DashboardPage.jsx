import React, { useEffect, useState } from 'react';
import { TrendingUp, Award, Send, Eye, Loader } from 'lucide-react';
import StatCard from '../components/Dashboard/StatCard';
import RecentBugsCard from '../components/Dashboard/RecentBugsCard';
import RecentSubmissionsCard from '../components/Dashboard/RecentSubmissionsCard';
import { useBugService, useSubmissionService, useRewardService } from '../hooks/useServices';

const DashboardPage = () => {
  const bugService = useBugService();
  const submissionService = useSubmissionService();
  const rewardService = useRewardService();
  
  const [stats, setStats] = useState({
    totalEarnings: 0,
    approvedSubmissions: 0,
    pendingSubmissions: 0,
    viewsCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const [bugsResult, submissionsResult, rewardsResult] = await Promise.all([
          bugService.getAllBugs({ limit: 5 }),
          submissionService.getMySubmissions(),
          rewardService.getRewardSummary()
        ]);

        if (submissionsResult.success && rewardsResult.success) {
          const approved = submissionsResult.data?.filter(s => String(s.status).toUpperCase() === 'APPROVED').length || 0;
          const pending = submissionsResult.data?.filter(s => String(s.status).toUpperCase() === 'PENDING').length || 0;
          const totalEarnings = rewardsResult.data?.totalEarnings || 0;

          setStats({
            totalEarnings,
            approvedSubmissions: approved,
            pendingSubmissions: pending,
            viewsCount: 1243
          });
        }
      } catch (err) {
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your security bounty overview.</p>
        </div>

        {loading ? (
          <div className="card-elevated text-center py-12">
            <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                icon={TrendingUp}
                label="Total Earnings"
                value={`$${stats.totalEarnings.toLocaleString()}`}
                change="+12.5%"
                color="primary"
              />
              <StatCard
                icon={Award}
                label="Approved Submissions"
                value={stats.approvedSubmissions.toString()}
                change="+3"
                color="success"
              />
              <StatCard
                icon={Send}
                label="Pending Submissions"
                value={stats.pendingSubmissions.toString()}
                change="2 updated"
                color="warning"
              />
              <StatCard
                icon={Eye}
                label="Posts Viewed"
                value={stats.viewsCount.toLocaleString()}
                change="+43%"
                color="danger"
              />
            </div>

            {/* Charts and Recent Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Bugs */}
              <div className="lg:col-span-2">
                <RecentBugsCard />
              </div>

              {/* Recent Submissions */}
              <div>
                <RecentSubmissionsCard />
              </div>
            </div>

            {/* Activity Chart */}
            <div className="mt-6 card-elevated">
              <h3 className="text-xl font-bold mb-6">Earnings Over Time</h3>
              <div className="h-64 bg-gradient-to-b from-primary-100 to-transparent rounded-lg flex items-end justify-around p-4">
                {[40, 60, 45, 70, 55, 80, 65, 75, 90, 70, 85, 95].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 mx-1 bg-primary-600 rounded-t hover:bg-primary-700 transition"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
