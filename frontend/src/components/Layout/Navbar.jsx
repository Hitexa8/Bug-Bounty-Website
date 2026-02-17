import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, User, LogOut, Settings } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isAuthenticated] = useState(!!localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40 shadow-sm">
      <div className="px-4 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold gradient-text">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-400 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">B</span>
          </div>
          BugBounty
        </Link>

        {/* Desktop Menu */}
        {isAuthenticated && (
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 transition">
              Dashboard
            </Link>
            <Link to="/bugs" className="text-gray-600 hover:text-primary-600 transition">
              Bugs
            </Link>
            <Link to="/submissions" className="text-gray-600 hover:text-primary-600 transition">
              Submissions
            </Link>
            <Link to="/rewards" className="text-gray-600 hover:text-primary-600 transition">
              Rewards
            </Link>
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <>
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  <User size={20} />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    <Link
                      to="/profile"
                      className="block px-4 py-3 text-gray-700 hover:bg-gray-50 transition flex items-center gap-2"
                    >
                      <User size={16} />
                      Profile
                    </Link>
                    <button
                      onClick={() => {}}
                      className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition flex items-center gap-2 border-t border-gray-200"
                    >
                      <Settings size={16} />
                      Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition flex items-center gap-2 border-t border-gray-200"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
