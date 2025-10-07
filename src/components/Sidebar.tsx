import React from 'react';
import { 
  BarChart3, 
  FileText, 
  Settings, 
  Shield, 
  TrendingUp,
  History,
  Brain
} from 'lucide-react';

interface SidebarProps {
  activeView: 'analyze' | 'train' | 'history' | 'analytics' | 'trust' | 'settings';
  onViewChange: (view: 'analyze' | 'train' | 'history' | 'analytics' | 'trust' | 'settings') => void;
}

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { icon: BarChart3, label: 'Dashboard', view: 'analyze' as const, active: activeView === 'analyze' },
    { icon: FileText, label: 'Analyze Article', view: 'analyze' as const, active: activeView === 'analyze' },
    { icon: Brain, label: 'Train Model', view: 'train' as const, active: activeView === 'train' },
    { icon: History, label: 'Analysis History', view: 'history' as const, active: activeView === 'history' },
    { icon: TrendingUp, label: 'Analytics', view: 'analytics' as const, active: activeView === 'analytics' },
    { icon: Shield, label: 'Trust Score', view: 'trust' as const, active: activeView === 'trust' },
    { icon: Settings, label: 'Settings', view: 'settings' as const, active: activeView === 'settings' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Shield className="h-8 w-8 text-blue-600" />
          <span className="text-xl font-bold text-gray-900">TrustAI</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onViewChange(item.view)}
            className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors ${
              item.active
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 cursor-pointer'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-white">
          <h3 className="font-medium mb-1">Upgrade to Pro</h3>
          <p className="text-sm text-blue-100 mb-3">Get advanced ML models and unlimited analysis</p>
          <button className="w-full bg-white text-blue-600 py-2 px-4 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}