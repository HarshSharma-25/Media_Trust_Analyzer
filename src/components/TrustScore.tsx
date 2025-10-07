import React from 'react';
import { Shield, Award, AlertTriangle, CheckCircle } from 'lucide-react';

export function TrustScore() {
  const trustMetrics = [
    { label: 'Overall Trust Rating', score: 87, icon: Shield, color: 'text-green-600' },
    { label: 'Source Reliability', score: 92, icon: Award, color: 'text-blue-600' },
    { label: 'Fact-Check Coverage', score: 78, icon: CheckCircle, color: 'text-purple-600' },
    { label: 'Bias Detection', score: 84, icon: AlertTriangle, color: 'text-orange-600' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="h-6 w-6 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-900">Trust Score Dashboard</h2>
        </div>

        {/* Trust Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {trustMetrics.map((metric, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
                <h3 className="font-semibold text-gray-900">{metric.label}</h3>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className={`text-3xl font-bold ${getScoreColor(metric.score)}`}>
                  {metric.score}
                </span>
                <span className="text-sm text-gray-500">/ 100</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(metric.score)}`}
                  style={{ width: `${metric.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Trust Score Explanation */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4">How Trust Scores Work</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
              <span><strong>90-100:</strong> Highly trustworthy sources with excellent fact-checking records</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
              <span><strong>70-89:</strong> Generally reliable with minor bias or occasional inaccuracies</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
              <span><strong>Below 70:</strong> Questionable reliability, requires additional verification</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}