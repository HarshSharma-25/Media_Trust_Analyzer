import React, { useState } from 'react';
import { Plus, Save, RotateCcw } from 'lucide-react';
import { TrainingDataItem } from '../../types';

interface ManualDataEntryProps {
  onAdd: (item: TrainingDataItem) => void;
}

export function ManualDataEntry({ onAdd }: ManualDataEntryProps) {
  const [formData, setFormData] = useState({
    text: '',
    label: 'Real',
    bias: 'Neutral',
    source: 'manual_entry'
  });

  const [savedCount, setSavedCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.text.trim()) {
      alert('Please enter article text');
      return;
    }

    const newItem: TrainingDataItem = {
      id: `manual-${Date.now()}`,
      text: formData.text.trim(),
      label: formData.label,
      bias: formData.bias,
      source: formData.source,
      created_at: new Date().toISOString(),
    };

    onAdd(newItem);
    setSavedCount(prev => prev + 1);
    
    // Reset form
    setFormData({
      text: '',
      label: 'Real',
      bias: 'Neutral',
      source: 'manual_entry'
    });
  };

  const handleReset = () => {
    setFormData({
      text: '',
      label: 'Real',
      bias: 'Neutral',
      source: 'manual_entry'
    });
  };

  const exampleTexts = [
    "Scientists at MIT have developed a new quantum computing breakthrough that could revolutionize data processing speeds by 1000x.",
    "Local weather reports indicate unusual storm patterns forming over the Pacific Ocean, meteorologists advise caution for coastal areas.",
    "Breaking: Celebrity announces shocking career change in exclusive interview, fans react with mixed emotions across social media platforms."
  ];

  const loadExample = (text: string) => {
    setFormData(prev => ({ ...prev, text }));
  };

  return (
    <div className="space-y-6">
      {savedCount > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-medium">
            ✅ {savedCount} training sample{savedCount > 1 ? 's' : ''} added successfully!
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Article Text */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Article Text *
          </label>
          <textarea
            value={formData.text}
            onChange={(e) => setFormData(prev => ({ ...prev, text: e.target.value }))}
            placeholder="Enter the full article text here..."
            className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            required
          />
          <div className="mt-2 text-sm text-gray-500">
            Character count: {formData.text.length}
          </div>
        </div>

        {/* Labels */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Truth Label *
            </label>
            <select
              value={formData.label}
              onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Real">Real</option>
              <option value="Fake">Fake</option>
              <option value="Misleading">Misleading</option>
              <option value="Satire">Satire</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bias Label
            </label>
            <select
              value={formData.bias}
              onChange={(e) => setFormData(prev => ({ ...prev, bias: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Neutral">Neutral</option>
              <option value="Left-leaning">Left-leaning</option>
              <option value="Right-leaning">Right-leaning</option>
              <option value="Emotional">Emotional</option>
              <option value="Sensational">Sensational</option>
            </select>
          </div>
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Source
          </label>
          <input
            type="text"
            value={formData.source}
            onChange={(e) => setFormData(prev => ({ ...prev, source: e.target.value }))}
            placeholder="e.g., CNN, BBC, manual_entry"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Add Training Sample</span>
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors flex items-center space-x-2"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {/* Example Texts */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Quick Examples</h3>
        <div className="space-y-3">
          {exampleTexts.map((text, index) => (
            <div key={index} className="bg-white rounded border p-3">
              <p className="text-sm text-gray-700 mb-2">{text}</p>
              <button
                onClick={() => loadExample(text)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
              >
                <Plus className="h-3 w-3" />
                <span>Use This Example</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}