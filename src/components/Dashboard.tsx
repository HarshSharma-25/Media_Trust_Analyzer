import React, { useState } from 'react';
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
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState<'analyze' | 'train' | 'history' | 'analytics' | 'trust' | 'settings'>('analyze');

  const handleLogin = async (email: string, password: string) => {
    // Simulate login API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ name: 'John Doe', email });
    setShowAuthModal(false);
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    // Simulate signup API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ name, email });
    setShowAuthModal(false);
  };

  const handleGoogleLogin = async () => {
    // Simulate Google login with account selection
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ name: 'John Doe', email: 'john.doe@gmail.com' });
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAnalyze = async (input: string, type: 'text' | 'url') => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    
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

  const renderMainContent = () => {
    switch (activeView) {
      case 'analyze':
        return (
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
        onLogin={handleLogin}
        onSignup={handleSignup}
        onGoogleLogin={handleGoogleLogin}
      />
      
      <NotificationCenter
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
      
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user}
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