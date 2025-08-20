import React from 'react';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

interface PredictionCardProps {
  prediction: string;
  accuracy: number;
  confidence: number;
}

export function PredictionCard({ prediction, accuracy, confidence }: PredictionCardProps) {
  const isReal = prediction.toLowerCase() === 'real';
  const icon = isReal ? CheckCircle : XCircle;
  const IconComponent = icon;
  
  const getColorClasses = () => {
    if (isReal) {
      return 'text-green-600 bg-green-50 border-green-200';
    }
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getConfidenceColor = () => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className={`rounded-xl border-2 p-6 ${getColorClasses()}`}>
      <div className="flex items-center space-x-3 mb-4">
        <IconComponent className="h-8 w-8" />
        <div>
          <h3 className="text-lg font-semibold">News Classification</h3>
          <p className="text-sm opacity-80">AI-powered authenticity analysis</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-medium">Prediction:</span>
          <span className="text-xl font-bold">{prediction}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-medium">Model Accuracy:</span>
          <span className="font-semibold">{accuracy}%</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-medium">Confidence:</span>
          <span className={`font-semibold ${getConfidenceColor()}`}>{confidence}%</span>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Confidence Level</span>
            <span>{confidence}%</span>
          </div>
          <div className="w-full bg-white bg-opacity-50 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                confidence >= 80 ? 'bg-green-500' : 
                confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}