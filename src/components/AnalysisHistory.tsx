import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { History, Search, Filter, Download, Eye, Trash2, Calendar } from 'lucide-react';

interface HistoryItem {
  id: string;
  title: string;
  content: string;
  prediction: string;
  confidence: number;
  trustScore: number;
  analyzedAt: Date;
  source: string;
}

export function AnalysisHistory() {
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPrediction, setFilterPrediction] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Mock history data
  const historyItems: HistoryItem[] = [
    {
      id: '1',
      title: 'Climate Change Report Analysis',
      content: 'Scientists warn of accelerating climate change impacts...',
      prediction: 'Real',
      confidence: 94,
      trustScore: 91,
      analyzedAt: new Date('2024-01-15'),
      source: 'Reuters'
    },
    {
      id: '2',
      title: 'Viral Social Media Claim',
      content: 'Unverified claim about new medical breakthrough...',
      prediction: 'Fake',
      confidence: 87,
      trustScore: 23,
      analyzedAt: new Date('2024-01-14'),
      source: 'Social Media'
    },
    {
      id: '3',
      title: 'Economic Policy Update',
      content: 'Government announces new economic stimulus package...',
      prediction: 'Real',
      confidence: 92,
      trustScore: 88,
      analyzedAt: new Date('2024-01-13'),
      source: 'AP News'
    }
  ];

  const filteredItems = historyItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterPrediction === 'all' || item.prediction.toLowerCase() === filterPrediction;
    return matchesSearch && matchesFilter;
  });

  const getPredictionColor = (prediction: string) => {
    return prediction === 'Real' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50';
  };

  const getTrustScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (!isAuthenticated) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <History className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Sign In Required</h3>
          <p className="text-gray-600">Please sign in to view your analysis history.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <History className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Analysis History</h2>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search analysis history..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <select
            value={filterPrediction}
            onChange={(e) => setFilterPrediction(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Results</option>
            <option value="real">Real News</option>
            <option value="fake">Fake News</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="date">Sort by Date</option>
            <option value="confidence">Sort by Confidence</option>
            <option value="trust">Sort by Trust Score</option>
          </select>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>

        {/* History Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPredictionColor(item.prediction)}`}>
                      {item.prediction}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3">{item.content}</p>
                  
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-1">
                      <span className="text-gray-500">Confidence:</span>
                      <span className="font-medium">{item.confidence}%</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-gray-500">Trust Score:</span>
                      <span className={`font-medium ${getTrustScoreColor(item.trustScore)}`}>
                        {item.trustScore}%
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      <span className="text-gray-500">{item.analyzedAt.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-gray-500">Source:</span>
                      <span className="text-gray-700">{item.source}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <History className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Analysis History</h3>
            <p className="text-gray-600">Start analyzing articles to build your history.</p>
          </div>
        )}
      </div>
    </div>
  );
}