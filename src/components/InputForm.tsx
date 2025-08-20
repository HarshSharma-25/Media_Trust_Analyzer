import React, { useState } from 'react';
import { FileText, Link, Upload, Zap } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (input: string, type: 'text' | 'url') => void;
  loading: boolean;
}

export function InputForm({ onAnalyze, loading }: InputFormProps) {
  const [activeTab, setActiveTab] = useState<'text' | 'url'>('text');
  const [textInput, setTextInput] = useState('');
  const [urlInput, setUrlInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = activeTab === 'text' ? textInput : urlInput;
    if (input.trim()) {
      onAnalyze(input.trim(), activeTab);
    }
  };

  const handleExampleLoad = () => {
    const exampleText = "Scientists at Stanford University have discovered a revolutionary new treatment for diabetes that could potentially cure the disease within five years. The breakthrough involves gene therapy techniques that restore insulin production in pancreatic cells. Clinical trials are expected to begin next year with promising preliminary results showing 90% success rate in laboratory studies.";
    setTextInput(exampleText);
    setActiveTab('text');
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <FileText className="h-6 w-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Article Analysis</h2>
        </div>
        <button
          onClick={handleExampleLoad}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
        >
          <Zap className="h-4 w-4" />
          <span>Load Example</span>
        </button>
      </div>

      <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
        <button
          type="button"
          onClick={() => setActiveTab('text')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'text'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Text Article</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'url'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Link className="h-4 w-4" />
          <span>Article URL</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {activeTab === 'text' ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Paste your article text below
            </label>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Paste the full article text here for analysis..."
              className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              required
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter article URL
            </label>
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://example.com/article"
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              <span>Analyze Article</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}