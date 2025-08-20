import React from 'react';
import { AnalysisResult } from '../types';
import { PredictionCard } from './results/PredictionCard';
import { BiasCard } from './results/BiasCard';
import { SummaryCard } from './results/SummaryCard';
import { ReferencesCard } from './results/ReferencesCard';

interface ResultsSectionProps {
  results: AnalysisResult;
}

export function ResultsSection({ results }: ResultsSectionProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900">Analysis Results</h2>
        <span className="text-sm text-gray-500">
          Analyzed on {new Date(results.analysis_date).toLocaleDateString()}
        </span>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PredictionCard 
          prediction={results.prediction}
          accuracy={results.accuracy}
          confidence={results.confidence_score}
        />
        <BiasCard bias={results.bias} />
      </div>
      
      <SummaryCard summary={results.summary} />
      <ReferencesCard references={results.references} />
    </div>
  );
}