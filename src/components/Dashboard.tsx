import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { signOut } from '../lib/supabase';
import { Header } from './Header';
import { AuthModal } from './auth/AuthModal';
import { NotificationCenter } from './notifications/NotificationCenter';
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
  const { user, loading, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeView, setActiveView] = useState<'analyze' | 'train' | 'history' | 'analytics' | 'trust' | 'settings'>('analyze');

  const handleLogout = async () => {
    await signOut();
    // Force page refresh to update auth state
    window.location.reload();
  };

  const handleAnalyze = async (input: string, type: 'text' | 'url') => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    setIsAnalyzing(true);
    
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
    setIsAnalyzing(false);
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50 items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  const renderMainContent = () => {
    switch (activeView) {
      case 'analyze':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <InputForm onAnalyze={handleAnalyze} loading={isAnalyzing} />
              {results && <ResultsSection results={results} />}
            </div>
            <div className="space-y-6">
              <ModelStatus />
            </div>
            <div className="space-y-6">
              <NewsChatbot />
            </div>
          </div>
        );
      case 'train':
        return <TrainingSection />;
      case 'history':
        return <AnalysisHistory />;
      case 'analytics':
        return <Analytics />;
      case 'trust':
        return <TrustScore />;
      case 'settings':
        return <Settings />;
      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900">Feature Coming Soon</h2>
            <p className="text-gray-600 mt-2">This feature is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      
      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
      
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user ? { 
            name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
            email: user.email || ''
          } : null}
          onAuthClick={() => setShowAuthModal(true)}
          onNotificationClick={() => setShowNotifications(true)}
          onLogout={handleLogout}
          notificationCount={3}
        />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderMainContent()}
          </div>
        </main>
      </div>
    </div>
  );
}