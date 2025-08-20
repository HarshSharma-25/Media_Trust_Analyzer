import React from 'react';
import { Scale, TrendingUp as TrendingLeft, TrendingUp as TrendingRight, Heart } from 'lucide-react';

interface BiasCardProps {
  bias: string;
}

export function BiasCard({ bias }: BiasCardProps) {
  const getBiasIcon = () => {
    switch (bias.toLowerCase()) {
      case 'left-leaning':
        return TrendingLeft;
      case 'right-leaning':
        return TrendingRight;
      case 'emotional':
        return Heart;
      default:
        return Scale;
    }
  };

  const getBiasColor = () => {
    switch (bias.toLowerCase()) {
      case 'left-leaning':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'right-leaning':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'emotional':
        return 'text-purple-600 bg-purple-50 border-purple-200';
      default:
        return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const IconComponent = getBiasIcon();

  return (
    <div className={`rounded-xl border-2 p-6 ${getBiasColor()}`}>
      <div className="flex items-center space-x-3 mb-4">
        <IconComponent className="h-8 w-8" />
        <div>
          <h3 className="text-lg font-semibold">Bias Detection</h3>
          <p className="text-sm opacity-80">Political & ideological analysis</p>
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-medium">Detected Bias:</span>
          <span className="text-xl font-bold">{bias}</span>
        </div>
        
        <div className="mt-4 space-y-2">
          <div className="text-sm font-medium mb-2">Bias Spectrum</div>
          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
            <span>Left</span>
            <span>Neutral</span>
            <span>Right</span>
          </div>
          <div className="relative w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`absolute h-2 w-3 rounded-full ${
                bias === 'Left-leaning' ? 'bg-blue-500 left-2' :
                bias === 'Right-leaning' ? 'bg-red-500 right-2' :
                'bg-green-500 left-1/2 transform -translate-x-1/2'
              } transition-all duration-300`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}