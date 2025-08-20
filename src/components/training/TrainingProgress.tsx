import React from 'react';
import { Brain, Clock, Database, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';

interface TrainingProgressProps {
  progress: number;
  isTraining: boolean;
  dataCount: number;
}

export function TrainingProgress({ progress, isTraining, dataCount }: TrainingProgressProps) {
  const stages = [
    { name: 'Data Preprocessing', threshold: 20, icon: Database },
    { name: 'Model Initialization', threshold: 40, icon: Brain },
    { name: 'Training Epochs', threshold: 80, icon: TrendingUp },
    { name: 'Validation & Testing', threshold: 95, icon: CheckCircle },
    { name: 'Model Deployment', threshold: 100, icon: CheckCircle },
  ];

  const currentStage = stages.find(stage => progress < stage.threshold) || stages[stages.length - 1];
  const completedStages = stages.filter(stage => progress >= stage.threshold);

  const estimatedTime = isTraining ? Math.max(1, Math.round((100 - progress) * 0.5)) : 0;

  return (
    <div className="space-y-6">
      {/* Training Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Brain className={`h-8 w-8 ${isTraining ? 'text-blue-600 animate-pulse' : 'text-green-600'}`} />
          <h3 className="text-xl font-semibold text-gray-900">
            {isTraining ? 'Training in Progress' : progress === 100 ? 'Training Complete' : 'Training Ready'}
          </h3>
        </div>
        
        {isTraining && (
          <p className="text-gray-600">
            Training model with {dataCount} samples • Estimated time: {estimatedTime} minutes
          </p>
        )}
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Overall Progress</span>
          <span className="text-sm font-medium text-gray-900">{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${
              progress === 100 ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {isTraining && (
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>Current Stage: {currentStage.name}</span>
          </div>
        )}
      </div>

      {/* Training Stages */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Training Stages</h4>
        <div className="space-y-3">
          {stages.map((stage, index) => {
            const isCompleted = progress >= stage.threshold;
            const isCurrent = currentStage.name === stage.name && isTraining;
            const IconComponent = stage.icon;
            
            return (
              <div key={stage.name} className="flex items-center space-x-3">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  isCompleted ? 'bg-green-100 text-green-600' :
                  isCurrent ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    <IconComponent className={`h-4 w-4 ${isCurrent ? 'animate-pulse' : ''}`} />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className={`font-medium ${
                    isCompleted ? 'text-green-700' :
                    isCurrent ? 'text-blue-700' :
                    'text-gray-500'
                  }`}>
                    {stage.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {isCompleted ? 'Completed' : 
                     isCurrent ? 'In Progress' : 
                     'Pending'}
                  </div>
                </div>
                
                <div className="text-sm text-gray-400">
                  {stage.threshold}%
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Training Metrics (shown during/after training) */}
      {(isTraining || progress > 0) && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Training Metrics</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(85 + progress * 0.1)}%
              </div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {(0.75 + progress * 0.002).toFixed(3)}
              </div>
              <div className="text-sm text-gray-600">F1 Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {(2.5 - progress * 0.02).toFixed(2)}
              </div>
              <div className="text-sm text-gray-600">Loss</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(progress / 10)}
              </div>
              <div className="text-sm text-gray-600">Epochs</div>
            </div>
          </div>
        </div>
      )}

      {/* Success Message */}
      {progress === 100 && !isTraining && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-green-800 mb-2">Training Complete!</h3>
          <p className="text-green-700">
            Your model has been successfully trained with {dataCount} samples and is ready for deployment.
          </p>
        </div>
      )}
    </div>
  );
}