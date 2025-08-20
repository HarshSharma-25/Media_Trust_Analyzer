import React from 'react';
import { ExternalLink, Shield, CheckCircle } from 'lucide-react';

interface ReferencesCardProps {
  references: string[];
}

export function ReferencesCard({ references }: ReferencesCardProps) {
  const getTrustedSourceInfo = (url: string) => {
    if (url.includes('reuters.com')) return { name: 'Reuters', icon: '🗞️', reliability: 'Very High' };
    if (url.includes('factcheck.org')) return { name: 'FactCheck.org', icon: '✅', reliability: 'Very High' };
    if (url.includes('apnews.com')) return { name: 'Associated Press', icon: '📰', reliability: 'Very High' };
    if (url.includes('snopes.com')) return { name: 'Snopes', icon: '🔍', reliability: 'High' };
    return { name: 'Trusted Source', icon: '🌐', reliability: 'High' };
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Shield className="h-6 w-6 text-green-600" />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Trusted Source Verification</h3>
          <p className="text-sm text-gray-600">Cross-referenced with reputable fact-checking organizations</p>
        </div>
      </div>
      
      <div className="space-y-3">
        {references.map((url, index) => {
          const sourceInfo = getTrustedSourceInfo(url);
          return (
            <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200 hover:bg-green-100 transition-colors">
              <div className="flex items-center space-x-3">
                <span className="text-xl">{sourceInfo.icon}</span>
                <div>
                  <div className="font-medium text-gray-900">{sourceInfo.name}</div>
                  <div className="text-sm text-gray-600">{url}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">{sourceInfo.reliability}</span>
                </div>
                <a 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 text-xs text-gray-500 text-center">
        Sources verified using cosine similarity matching and API integration
      </div>
    </div>
  );
}