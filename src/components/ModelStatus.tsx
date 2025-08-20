import React from 'react';
import { Brain, Calendar, TrendingUp, Zap, Database, Clock } from 'lucide-react';

export function ModelStatus() {
  const metrics = [
    { label: 'Accuracy', value: '91.3%', icon: TrendingUp, color: 'text-green-600' },
    { label: 'F1 Score', value: '0.89', icon: Zap, color: 'text-blue-600' },
    { label: 'Precision', value: '90.1%', icon: TrendingUp, color: 'text-purple-600' },
    { label: 'Recall', value: '88.7%', icon: TrendingUp, color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Model Status Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Brain className="h-6 w-6 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">Model Status</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Current Version</span>
            <span className="font-semibold text-purple-600">v2.1</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Status</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1.5 animate-pulse"></div>
              Active
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Last Trained</span>
            <div className="flex items-center space-x-1 text-sm">
              <Calendar className="h-3 w-3 text-gray-400" />
              <span>2 days ago</span>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Training Progress</span>
              <span className="text-sm font-medium">100%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="h-6 w-6 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">Performance Metrics</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <metric.icon className={`h-4 w-4 ${metric.color}`} />
                <span className="text-sm font-medium text-gray-700">{metric.label}</span>
              </div>
              <span className={`text-xl font-bold ${metric.color}`}>{metric.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Database className="h-6 w-6 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Analysis Stats</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Articles Analyzed Today</span>
            <span className="font-semibold text-blue-600">247</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Fake News Detected</span>
            <span className="font-semibold text-red-600">31</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Average Processing Time</span>
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3 text-gray-400" />
              <span className="font-semibold">1.2s</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Success Rate</span>
            <span className="font-semibold text-green-600">99.7%</span>
          </div>
        </div>
      </div>

      {/* Training Queue */}
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Zap className="h-5 w-5 text-blue-600" />
          <h4 className="font-semibold text-gray-900">Next Training Session</h4>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Scheduled model retraining with latest dataset updates
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700">Starts in 3 hours</span>
          <button className="bg-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}