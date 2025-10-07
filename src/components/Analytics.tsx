import React from 'react';
import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';

export function Analytics() {
  const stats = [
    { label: 'Total Analyses', value: '1,247', change: '+12%', color: 'text-blue-600' },
    { label: 'Fake News Detected', value: '342', change: '+8%', color: 'text-red-600' },
    { label: 'Accuracy Rate', value: '94.2%', change: '+2.1%', color: 'text-green-600' },
    { label: 'Avg Trust Score', value: '78.5', change: '+5.3%', color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-900">Analytics Dashboard</h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">{stat.label}</span>
                <span className="text-xs text-green-600 font-medium">{stat.change}</span>
              </div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Analysis Trends Chart</p>
              <p className="text-sm text-gray-500">Coming Soon</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
            <div className="text-center">
              <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">Source Distribution</p>
              <p className="text-sm text-gray-500">Coming Soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}