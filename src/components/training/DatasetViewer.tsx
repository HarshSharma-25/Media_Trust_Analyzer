import React, { useState } from 'react';
import { Trash2, Eye, EyeOff, Play, Database, Filter } from 'lucide-react';
import { TrainingDataItem } from '../../types';

interface DatasetViewerProps {
  data: TrainingDataItem[];
  onDelete: (index: number) => void;
  onStartTraining: () => void;
  isTraining: boolean;
}

export function DatasetViewer({ data, onDelete, onStartTraining, isTraining }: DatasetViewerProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [filterLabel, setFilterLabel] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const filteredData = data.filter(item => {
    const labelMatch = filterLabel === 'all' || item.label === filterLabel;
    const sourceMatch = filterSource === 'all' || item.source === filterSource;
    return labelMatch && sourceMatch;
  });

  const labelCounts = data.reduce((acc, item) => {
    acc[item.label] = (acc[item.label] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sourceCounts = data.reduce((acc, item) => {
    acc[item.source] = (acc[item.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <Database className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Training Data</h3>
        <p className="text-gray-600 mb-6">
          Upload files or add manual entries to build your training dataset.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Dataset Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-600">{data.length}</div>
          <div className="text-sm text-blue-700">Total Samples</div>
        </div>
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">{labelCounts['Real'] || 0}</div>
          <div className="text-sm text-green-700">Real News</div>
        </div>
        <div className="bg-red-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-red-600">{labelCounts['Fake'] || 0}</div>
          <div className="text-sm text-red-700">Fake News</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-600">{Object.keys(sourceCounts).length}</div>
          <div className="text-sm text-purple-700">Sources</div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={filterLabel}
              onChange={(e) => setFilterLabel(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm"
            >
              <option value="all">All Labels</option>
              {Object.keys(labelCounts).map(label => (
                <option key={label} value={label}>{label} ({labelCounts[label]})</option>
              ))}
            </select>
          </div>
          
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm"
          >
            <option value="all">All Sources</option>
            {Object.keys(sourceCounts).map(source => (
              <option key={source} value={source}>{source} ({sourceCounts[source]})</option>
            ))}
          </select>
        </div>

        <button
          onClick={onStartTraining}
          disabled={isTraining || data.length === 0}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          <Play className="h-4 w-4" />
          <span>{isTraining ? 'Training...' : 'Start Training'}</span>
        </button>
      </div>

      {/* Dataset Items */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredData.map((item, index) => {
          const isExpanded = expandedItems.has(item.id);
          const truncatedText = item.text.length > 150 ? item.text.substring(0, 150) + '...' : item.text;
          
          return (
            <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.label === 'Real' ? 'bg-green-100 text-green-800' :
                      item.label === 'Fake' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.label}
                    </span>
                    {item.bias && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {item.bias}
                      </span>
                    )}
                    <span className="text-xs text-gray-500">{item.source}</span>
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {isExpanded ? item.text : truncatedText}
                  </p>
                  
                  {item.text.length > 150 && (
                    <button
                      onClick={() => toggleExpanded(item.id)}
                      className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                    >
                      {isExpanded ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
                    </button>
                  )}
                </div>
                
                <button
                  onClick={() => onDelete(index)}
                  className="ml-4 text-red-600 hover:text-red-700 p-1"
                  title="Delete item"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              
              <div className="mt-3 text-xs text-gray-500">
                Added: {new Date(item.created_at).toLocaleDateString()}
              </div>
            </div>
          );
        })}
      </div>

      {filteredData.length === 0 && data.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No items match the current filters.</p>
        </div>
      )}
    </div>
  );
}