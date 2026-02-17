import React, { useState, useEffect } from 'react';
import { TrendingUp, Award, Wallet, ArrowUpRight, ArrowDownLeft, Loader } from 'lucide-react';
import { useRewardService } from '../hooks/useServices';

const RewardsPage = () => {
  const { getMyRewards, getRewardSummary } = useRewardService();
  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('bank');
  const [rewards, setRewards] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRewardsData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [rewardsResult, summaryResult] = await Promise.all([
          getMyRewards({ page: 1, limit: 20 }),
          getRewardSummary()
        ]);

        if (rewardsResult.success) {
          setRewards(rewardsResult.data || []);
        } else {
          setError(rewardsResult.error || 'Failed to load rewards');
        }

        if (summaryResult.success) {
          setSummary(summaryResult.data);
        }
      } catch (err) {
        setError('An error occurred while loading rewards');
      } finally {
        setLoading(false);
      }
    };

    fetchRewardsData();
  }, [getMyRewards, getRewardSummary]);

  const earningsData = [
    { month: 'Jan', amount: 1200 },
    { month: 'Feb', amount: 1900 },
    { month: 'Mar', amount: 1600 },
    { month: 'Apr', amount: 2400 },
    { month: 'May', amount: 2200 },
    { month: 'Jun', amount: 3200 }
  ];

  const rewardTiers = [
    {
      tier: 'Bronze',
      totalEarnings: '$1,000 - $2,999',
      badge: '🥉',
      perks: ['Bronze badge', 'Featured on leaderboard', 'Direct messaging']
    },
    {
      tier: 'Silver',
      totalEarnings: '$3,000 - $9,999',
      badge: '🥈',
      perks: ['Silver badge', 'Featured on leaderboard', 'Direct messaging', 'Priority reviews']
    },
    {
      tier: 'Gold',
      totalEarnings: '$10,000+',
      badge: '🥇',
      perks: ['Gold badge', 'Featured on leaderboard', 'Direct messaging', 'Priority reviews', 'Exclusive programs']
    }
  ];

  const transactions = [
    { id: 1, type: 'earning', title: 'XSS Vulnerability', amount: 1000, date: '2 days ago' },
    { id: 2, type: 'earning', title: 'SQL Injection', amount: 1500, date: '5 days ago' },
    { id: 3, type: 'withdrawal', title: 'Withdrawal to Bank', amount: -500, date: '1 week ago' },
    { id: 4, type: 'earning', title: 'CSRF Token Missing', amount: 800, date: '2 weeks ago' },
    { id: 5, type: 'earning', title: 'Rate Limiting Bypass', amount: 1200, date: '3 weeks ago' }
  ];

  const totalEarnings = summary?.totalEarnings || 0;
  const pendingPayouts = summary?.pendingAmount || 0;
  const withdrawn = summary?.withdrawnAmount || 0;

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Rewards & Earnings</h1>
          <p className="text-gray-600">Track your earnings and manage your rewards</p>
        </div>

        {error && (
          <div className="card-elevated mb-8 border-l-4 border-red-500 bg-red-50">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        {loading ? (
          <div className="card-elevated text-center py-12">
            <Loader size={32} className="text-blue-600 mx-auto animate-spin mb-4" />
            <p className="text-gray-600">Loading rewards...</p>
          </div>
        ) : (
          <>
            {/* Total Earnings Card */}
            <div className="card-elevated mb-8 bg-gradient-to-br from-blue-500 to-sky-400 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-blue-100 mb-2">Total Earnings</p>
                  <p className="text-5xl font-bold mb-2">${totalEarnings.toLocaleString()}</p>
                  <p className="text-blue-100">+12% from last month</p>
                </div>
                <Award size={48} className="opacity-20" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Stats Cards */}
              <div className="card-elevated">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">Pending Payouts</h3>
                  <Wallet size={20} className="text-orange-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">${pendingPayouts.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mt-2">From approved submissions</p>
              </div>

              <div className="card-elevated">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">Withdrawn</h3>
                  <ArrowDownLeft size={20} className="text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">${withdrawn.toLocaleString()}</p>
                <p className="text-sm text-gray-600 mt-2">Total withdrawn this year</p>
              </div>

              <div className="card-elevated">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">Current Tier</h3>
                  <TrendingUp size={20} className="text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">🥈 Silver</p>
                <p className="text-sm text-gray-600 mt-2">Next: $10,000 for Gold</p>
              </div>
            </div>

        {/* Earnings Chart */}
        <div className="card-elevated mb-8 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Earnings Trend (Last 6 months)</h2>
          <div className="space-y-3">
            {earningsData.map((data) => {
              const maxAmount = Math.max(...earningsData.map(d => d.amount));
              const percentage = (data.amount / maxAmount) * 100;
              return (
                <div key={data.month} className="flex items-end gap-3">
                  <span className="w-12 font-semibold text-gray-700 text-sm">{data.month}</span>
                  <div className="flex-1 flex items-end gap-2">
                    <div 
                      className="bg-gradient-to-t from-blue-500 to-sky-400 rounded-t-lg transition-all"
                      style={{ height: `${percentage}px` }}
                    />
                  </div>
                  <span className="w-16 text-right font-semibold text-gray-900 text-sm">${data.amount}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Withdrawal Section */}
          <div className="card-elevated">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Request Withdrawal</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <span className="absolute left-3 top-3 text-gray-600">$</span>
                    <input
                      type="number"
                      value={withdrawalAmount}
                      onChange={(e) => setWithdrawalAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="input-field pl-7"
                    />
                  </div>
                  <button className="btn btn-secondary">Max</button>
                </div>
                <p className="text-sm text-gray-600 mt-2">Available: $1,800</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Withdrawal Method</label>
                <div className="space-y-2">
                  {[
                    { id: 'bank', label: 'Bank Transfer', icon: '🏦' },
                    { id: 'paypal', label: 'PayPal', icon: '🅿️' },
                    { id: 'crypto', label: 'Cryptocurrency', icon: '₿' }
                  ].map(method => (
                    <label key={method.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                      <input
                        type="radio"
                        value={method.id}
                        checked={selectedMethod === method.id}
                        onChange={(e) => setSelectedMethod(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-lg">{method.icon}</span>
                      <span className="font-medium text-gray-700">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary w-full">Request Withdrawal</button>
            </div>
          </div>

          {/* Reward Tiers */}
          <div className="card-elevated">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Reward Tiers</h2>
            <div className="space-y-4">
              {rewardTiers.map((tier, idx) => (
                <div key={idx} className={`p-4 rounded-lg border-2 transition ${
                  idx === 1 ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">{tier.badge} {tier.tier}</p>
                      <p className="text-sm text-gray-600">{tier.totalEarnings}</p>
                    </div>
                    {idx === 1 && <span className="px-2 py-1 bg-blue-500 text-white text-xs font-bold rounded">Your Tier</span>}
                  </div>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {tier.perks.map((perk, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-blue-500">✓</span> {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="card-elevated">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h2>
          <div className="space-y-3">
            {rewards.length > 0 ? (
              rewards.slice(0, 5).map(tx => (
                <div key={tx.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-100">
                      <ArrowUpRight className="text-green-600" size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Bug Fix Reward</p>
                      <p className="text-sm text-gray-600">{tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : 'Recently'}</p>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-green-600">
                    +${tx.amount || 0}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-gray-600 text-center py-4">No transactions yet</p>
            )}
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};

export default RewardsPage;
