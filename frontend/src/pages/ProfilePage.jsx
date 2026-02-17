import React, { useState, useEffect } from 'react';
import { Camera, Lock, Bell, User, Trash2, LogOut, Award, FileText, Eye, EyeOff, Loader } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useUserService } from '../hooks/useServices';

const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();
  const { updateUserProfile } = useUserService();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    fullName: user?.name || 'John Doe',
    email: user?.email || 'john.doe@example.com',
    phone: user?.phone || '+1 (555) 000-1234',
    bio: user?.bio || 'Security researcher and ethical hacker'
  });

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const result = await updateUserProfile({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        bio: formData.bio
      });

      if (result.success) {
        setSuccess('Profile updated successfully!');
        setIsEditingProfile(false);
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.error || 'Failed to update profile');
      }
    } catch (err) {
      setError('An error occurred while updating your profile');
    } finally {
      setLoading(false);
    }
  };

  const badges = [
    { id: 1, name: 'First Bug', icon: '🐛', unlocked: true },
    { id: 2, name: 'Silver Investor', icon: '🥈', unlocked: true },
    { id: 3, name: 'Quick Hacker', icon: '⚡', unlocked: true },
    { id: 4, name: 'Team Player', icon: '👥', unlocked: false },
    { id: 5, name: 'Legendary', icon: '👑', unlocked: false },
    { id: 6, name: 'Security Expert', icon: '🔐', unlocked: false }
  ];

  return (
    <div className="pt-20 pb-12 px-4 lg:px-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </div>

        {/* Profile Picture & Basic Info */}
        <div className="card-elevated mb-8">
          <div className="flex items-start gap-6 flex-col sm:flex-row">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center text-white text-3xl font-bold">
                {formData.fullName.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition" disabled={loading}>
                <Camera size={16} />
              </button>
            </div>

            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{formData.fullName}</h2>
              <p className="text-gray-600 mb-4">{formData.email}</p>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🥈</span>
                <span className="font-semibold text-gray-900">Silver Tier</span>
                <span className="text-sm text-gray-600">• ${user?.totalEarnings || 10700} earned</span>
              </div>
              {!isEditingProfile ? (
                <button 
                  onClick={() => setIsEditingProfile(true)}
                  className="btn btn-primary"
                  disabled={loading}
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={handleSaveProfile}
                    className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Save Changes'
                    )}
                  </button>
                  <button 
                    onClick={() => setIsEditingProfile(false)}
                    className="btn btn-outline"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="card-elevated mb-8 border-l-4 border-green-500 bg-green-50">
            <p className="text-green-700 font-semibold">✓ {success}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="card-elevated mb-8 border-l-4 border-red-500 bg-red-50">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        {/* Profile Information */}
        {isEditingProfile && (
          <div className="card-elevated mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Profile Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="4"
                  className="input-field"
                />
              </div>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card-elevated">
            <p className="text-sm text-gray-600 mb-1">Total Bugs Found</p>
            <p className="text-3xl font-bold text-gray-900">42</p>
          </div>
          <div className="card-elevated">
            <p className="text-sm text-gray-600 mb-1">Approvals Rate</p>
            <p className="text-3xl font-bold text-green-600">95%</p>
          </div>
          <div className="card-elevated">
            <p className="text-sm text-gray-600 mb-1">Total Earned</p>
            <p className="text-3xl font-bold text-gray-900">$10.7K</p>
          </div>
          <div className="card-elevated">
            <p className="text-sm text-gray-600 mb-1">Member Since</p>
            <p className="text-lg font-bold text-gray-900">Jan 2023</p>
          </div>
        </div>

        {/* Badges */}
        <div className="card-elevated mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award size={24} /> Badges & Achievements
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {badges.map(badge => (
              <div 
                key={badge.id}
                className={`p-4 rounded-lg border-2 transition text-center ${
                  badge.unlocked 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <p className="text-3xl mb-2">{badge.icon}</p>
                <p className="font-semibold text-sm text-gray-900">{badge.name}</p>
                {!badge.unlocked && <p className="text-xs text-gray-600 mt-1">Locked</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Security Settings */}
          <div className="card-elevated">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Lock size={24} /> Security Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    className="input-field pr-10"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="input-field"
                />
              </div>

              <button className="btn btn-primary w-full">Update Password</button>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-3">Two-Factor Authentication</p>
                <button className="btn btn-outline w-full">Enable 2FA</button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card-elevated">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Bell size={24} /> Notifications
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Email on submission approval', enabled: true },
                { label: 'Email on new bug bounties', enabled: true },
                { label: 'Weekly digest of trending bugs', enabled: false },
                { label: 'Marketing and promotions', enabled: false },
                { label: 'Security alerts', enabled: true }
              ].map((notif, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked={notif.enabled}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-gray-700">{notif.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Documents & Legal */}
        <div className="card-elevated mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={24} /> Documents & Legal
          </h3>
          <div className="space-y-2">
            <a href="#" className="block p-3 text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Terms of Service
            </a>
            <a href="#" className="block p-3 text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Privacy Policy
            </a>
            <a href="#" className="block p-3 text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Bug Bounty Program Rules
            </a>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card-elevated border-2 border-red-200 bg-red-50">
          <h3 className="text-xl font-bold text-red-900 mb-4">Danger Zone</h3>
          <div className="space-y-3">
            <button className="btn w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white rounded-lg py-2 transition">
              <LogOut size={18} /> Logout from All Devices
            </button>
            <button className="btn w-full flex items-center justify-center gap-2 border-2 border-red-300 text-red-600 hover:bg-red-50 rounded-lg py-2 transition">
              <Trash2 size={18} /> Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
