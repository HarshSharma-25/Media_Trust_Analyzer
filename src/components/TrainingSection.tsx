import React, { useState } from 'react';
import { DataUpload } from './training/DataUpload';
import { ManualDataEntry } from './training/ManualDataEntry';
import { TrainingProgress } from './training/TrainingProgress';
import { DatasetViewer } from './training/DatasetViewer';
import { TrainingDataItem } from '../types';

export function TrainingSection() {
  const [activeTab, setActiveTab] = useState<'upload' | 'manual' | 'dataset' | 'progress'>('upload');
  const [trainingData, setTrainingData] = useState<TrainingDataItem[]>([]);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);

  const handleDataUpload = (data: TrainingDataItem[]) => {
    setTrainingData(prev => [...prev, ...data]);
  };

  const handleManualAdd = (item: TrainingDataItem) => {
    setTrainingData(prev => [...prev, item]);
  };

  const handleStartTraining = async () => {
    if (trainingData.length === 0) {
      alert('Please add training data first');
      return;
    }

    setIsTraining(true);
    setTrainingProgress(0);
    setActiveTab('progress');

    // Simulate training progress
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsTraining(false);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 500);
  };

  const handleDeleteItem = (index: number) => {
    setTrainingData(prev => prev.filter((_, i) => i !== index));
  };

  const tabs = [
    { id: 'upload', label: 'Upload Dataset', count: null },
    { id: 'manual', label: 'Manual Entry', count: null },
    { id: 'dataset', label: 'View Dataset', count: trainingData.length },
    { id: 'progress', label: 'Training', count: null },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Model Training Data</h2>
        
        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === 'upload' && (
            <DataUpload onDataUpload={handleDataUpload} />
          )}
          
          {activeTab === 'manual' && (
            <ManualDataEntry onAdd={handleManualAdd} />
          )}
          
          {activeTab === 'dataset' && (
            <DatasetViewer 
              data={trainingData} 
              onDelete={handleDeleteItem}
              onStartTraining={handleStartTraining}
              isTraining={isTraining}
            />
          )}
          
          {activeTab === 'progress' && (
            <TrainingProgress 
              progress={trainingProgress}
              isTraining={isTraining}
              dataCount={trainingData.length}
            />
          )}
        </div>
      </div>
    </div>
  );
}