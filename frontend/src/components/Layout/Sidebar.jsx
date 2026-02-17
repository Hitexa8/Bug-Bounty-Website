import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, LayoutDashboard, Bug, Send, Gift, User, Settings, AlertCircle } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: Bug, label: 'Bugs', href: '/bugs' },
    { icon: AlertCircle, label: 'Report Bug', href: '/report-bug' },
    { icon: Send, label: 'Submissions', href: '/submissions' },
    { icon: Gift, label: 'Rewards', href: '/rewards' },
  ];

  const isActive = (href) => location.pathname === href;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 w-64 h-[calc(100vh-64px)] bg-white border-r border-gray-200 transform transition-transform duration-300 z-40 lg:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Mobile close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 lg:hidden p-1 hover:bg-gray-100 rounded-lg"
        >
          <X size={20} />
        </button>

        {/* Navigation */}
        <nav className="p-6 space-y-2 pt-14 lg:pt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  active
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="absolute bottom-6 left-0 right-0 px-6 border-t border-gray-200 pt-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            <Settings size={20} />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
