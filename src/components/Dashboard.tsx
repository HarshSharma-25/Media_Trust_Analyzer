import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { InputForm } from './InputForm';
import { ResultsSection } from './ResultsSection';
import { ModelStatus } from './ModelStatus';
import { TrainingSection } from './TrainingSection';
import { AnalysisHistory } from './AnalysisHistory';
import { Analytics } from './Analytics';
import { TrustScore } from './TrustScore';
import { Settings } from './Settings';
import { NewsChatbot } from './NewsChatbot';
import { AnalysisResult } from '../types';

export function Dashboard() {
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState<'analyze' | 'train' | 'history' | 'analytics' | 'trust' | 'settings'>('analyze');

  const handleAnalyze = async (input: string, type: 'text' | 'url') => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock response based on input content
    const mockResults: AnalysisResult = {
      prediction: Math.random() > 0.3 ? 'Real' : 'Fake',
      accuracy: Math.round((Math.random() * 30 + 70) * 10) / 10,
      bias: ['Neutral', 'Left-leaning', 'Right-leaning', 'Emotional'][Math.floor(Math.random() * 4)],
      summary: input.length > 100 
        ? `${input.substring(0, 150)}...` 
        : "This article discusses current events with factual reporting and balanced perspective.",
      references: [
        'https://reuters.com/fact-check/article-verification',
        'https://factcheck.org/related-story',
        'https://apnews.com/hub/fact-checks',
        'https://snopes.com/fact-check/related'
      ],
      model_status: 'Trained v2.1',
      analysis_date: new Date().toISOString(),
      confidence_score: Math.round((Math.random() * 20 + 75) * 10) / 10
    };
    
    setResults(mockResults);
    setLoading(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeView === 'analyze' ? (
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <InputForm onAnalyze={handleAnalyze} loading={loading} />
                  {results && <ResultsSection results={results} />}
                </div>
                <div className="space-y-6">
                  <ModelStatus />
                </div>
                <div className="space-y-6">
                  <NewsChatbot />
                </div>
              </div>
            ) : activeView === 'train' ? (
              <TrainingSection />
            ) : activeView === 'history' ? (
              <AnalysisHistory />
            ) : activeView === 'analytics' ? (
              <Analytics />
            ) : activeView === 'trust' ? (
              <TrustScore />
            ) : activeView === 'settings' ? (
              <Settings />
            ) : (
              <div className="text-center py-12">
                <h2 className="text-xl font-semibold text-gray-900">Feature Coming Soon</h2>
                <p className="text-gray-600 mt-2">This feature is under development.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}