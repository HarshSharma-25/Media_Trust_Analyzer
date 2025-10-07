import React, { useState, useEffect } from 'react';
import { MessageCircle, Send, Bot, User, Bell, X, Minimize2, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface NewsNotification {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: Date;
  trustScore: number;
  category: 'breaking' | 'trending' | 'alert';
}

export function NewsChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI news assistant. I can help you analyze recent news, check fact-checking updates, and provide trust scores for trending stories. What would you like to know?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [notifications, setNotifications] = useState<NewsNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // Simulate real-time news notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const newsItems = [
        {
          title: 'Breaking: Major Climate Summit Reaches Agreement',
          summary: 'World leaders agree on new carbon reduction targets...',
          source: 'Reuters',
          trustScore: 92,
          category: 'breaking' as const
        },
        {
          title: 'Tech Giant Announces AI Breakthrough',
          summary: 'New language model shows 40% improvement in accuracy...',
          source: 'TechCrunch',
          trustScore: 87,
          category: 'trending' as const
        },
        {
          title: 'Misinformation Alert: Viral Video Debunked',
          summary: 'Fact-checkers confirm viral social media video is manipulated...',
          source: 'FactCheck.org',
          trustScore: 95,
          category: 'alert' as const
        }
      ];

      const randomNews = newsItems[Math.floor(Math.random() * newsItems.length)];
      const newNotification: NewsNotification = {
        id: Date.now().toString(),
        ...randomNews,
        timestamp: new Date()
      };

      setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      setUnreadCount(prev => prev + 1);
    }, 30000); // New notification every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        'I\'ve analyzed recent news trends. Here are the top verified stories from trusted sources...',
        'Based on my fact-checking database, this claim has been verified by multiple sources...',
        'I found 3 related articles with high trust scores. Would you like me to summarize them?',
        'This story appears in 12 reputable news sources. The consensus trust score is 89%...',
        'I\'ve cross-referenced this with our misinformation database. No red flags detected.'
      ];

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleNotificationClick = () => {
    setUnreadCount(0);
    setIsOpen(true);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'breaking': return 'bg-red-100 text-red-800';
      case 'trending': return 'bg-blue-100 text-blue-800';
      case 'alert': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrustScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="relative">
      {/* Notification Bell */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">News Alerts</h3>
          </div>
          <button
            onClick={handleNotificationClick}
            className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Recent Notifications */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-4">No recent news alerts</p>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(notification.category)}`}>
                    {notification.category.toUpperCase()}
                  </span>
                  <span className={`text-sm font-semibold ${getTrustScoreColor(notification.trustScore)}`}>
                    {notification.trustScore}%
                  </span>
                </div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">{notification.title}</h4>
                <p className="text-gray-600 text-xs mb-2">{notification.summary}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{notification.source}</span>
                  <span>{notification.timestamp.toLocaleTimeString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="font-medium">AI News Assistant</span>
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className={`fixed bottom-4 right-4 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 ${
          isMinimized ? 'h-14' : 'h-96'
        } transition-all duration-300`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900">AI News Assistant</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 p-4 space-y-3 overflow-y-auto h-64">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs px-3 py-2 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        {message.sender === 'bot' ? (
                          <Bot className="h-3 w-3" />
                        ) : (
                          <User className="h-3 w-3" />
                        )}
                        <span className="text-xs opacity-75">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask about recent news..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}