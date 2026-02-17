import React from 'react';

const StatCard = ({ icon: Icon, label, value, change, color }) => {
  const colorClasses = {
    primary: 'bg-primary-100 text-primary-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-yellow-100 text-yellow-600',
    danger: 'bg-red-100 text-red-600'
  };

  const changeColors = {
    primary: 'text-primary-600',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    danger: 'text-red-600'
  };

  return (
    <div className="card-elevated">
      <div className={`w-12 h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center mb-4`}>
        <Icon size={24} />
      </div>
      <p className="text-gray-600 text-sm mb-2">{label}</p>
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <span className={`text-sm font-semibold ${changeColors[color]}`}>{change}</span>
      </div>
    </div>
  );
};

export default StatCard;
