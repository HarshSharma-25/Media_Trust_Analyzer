import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, Bot, User, Bell, X, Minimize2, Maximize2, ExternalLink, Eye, Globe } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  language?: string;
}

interface NewsNotification {
  id: string;
  title: string;
  summary: string;
  source: string;
  timestamp: Date;
  trustScore: number;
  category: 'breaking' | 'trending' | 'alert';
  fullContent: string;
  sourceUrl: string;
  imageUrl?: string;
}

interface NewsDetailModalProps {
  news: NewsNotification;
  onClose: () => void;
}

function NewsDetailModal({ news, onClose }: NewsDetailModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(news.category)}`}>
              {news.category.toUpperCase()}
            </span>
            <span className={`text-lg font-semibold ${getTrustScoreColor(news.trustScore)}`}>
              Trust Score: {news.trustScore}%
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {news.imageUrl && (
            <img 
              src={news.imageUrl} 
              alt={news.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
          )}
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{news.title}</h1>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
            <span className="font-medium">{news.source}</span>
            <span>•</span>
            <span>{news.timestamp.toLocaleDateString()} at {news.timestamp.toLocaleTimeString()}</span>
          </div>

          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">{news.summary}</p>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {news.fullContent}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Source Reliability:</span>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                news.trustScore >= 90 ? 'bg-green-100 text-green-800' :
                news.trustScore >= 70 ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {news.trustScore >= 90 ? 'Very High' : news.trustScore >= 70 ? 'High' : 'Moderate'}
              </div>
            </div>
            
            <a
              href={news.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>View Original Source</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NewsChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI news assistant. I can help you with:\n\n🔍 Latest news updates\n📊 Fact-checking analysis\n🌍 News in multiple languages\n📈 Trust scores for sources\n\nJust ask me anything about current events!',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [notifications, setNotifications] = useState<NewsNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedNews, setSelectedNews] = useState<NewsNotification | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' }
  ];

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate real-time news notifications
  useEffect(() => {
    const newsItems = [
      {
        title: 'Breaking: Major Climate Summit Reaches Agreement',
        summary: 'World leaders agree on new carbon reduction targets...',
        source: 'Reuters',
        trustScore: 92,
        category: 'breaking' as const,
        fullContent: `In a historic move, world leaders at the Global Climate Summit have reached a comprehensive agreement on ambitious carbon reduction targets for the next decade. The agreement, signed by representatives from 195 countries, commits to reducing global carbon emissions by 50% by 2030.

The summit, held in Geneva, saw intense negotiations over the past week as delegates worked to address the growing climate crisis. Key provisions of the agreement include:

• Mandatory carbon reduction targets for all participating nations
• $500 billion in climate financing for developing countries
• Transition to renewable energy sources by 2035
• Protection of critical ecosystems and biodiversity

Environmental groups have praised the agreement as a "turning point" in the fight against climate change, while some critics argue the targets may not be ambitious enough to prevent catastrophic warming.

The agreement will now need to be ratified by individual governments, with implementation beginning in January 2025.`,
        sourceUrl: 'https://reuters.com/climate-summit-agreement',
        imageUrl: 'https://images.pexels.com/photos/9324336/pexels-photo-9324336.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        title: 'Tech Giant Announces AI Breakthrough',
        summary: 'New language model shows 40% improvement in accuracy...',
        source: 'TechCrunch',
        trustScore: 87,
        category: 'trending' as const,
        fullContent: `A major technology company has unveiled its latest artificial intelligence breakthrough, introducing a new language model that demonstrates a 40% improvement in accuracy over previous versions.

The new model, developed over three years by a team of 200 researchers, incorporates advanced neural network architectures and has been trained on a dataset 10 times larger than its predecessor.

Key improvements include:

• Enhanced natural language understanding
• Better context retention in long conversations
• Improved factual accuracy and reduced hallucinations
• Support for 50+ languages with native-level fluency
• Real-time learning capabilities

The company plans to integrate this technology into its consumer products starting next quarter, with potential applications in virtual assistants, content creation, and educational tools.

Industry experts believe this advancement could accelerate the adoption of AI across various sectors, though some raise concerns about the implications for employment and data privacy.

Beta testing will begin with select enterprise customers next month, with a full public release expected by the end of the year.`,
        sourceUrl: 'https://techcrunch.com/ai-breakthrough-announcement',
        imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        title: 'Misinformation Alert: Viral Video Debunked',
        summary: 'Fact-checkers confirm viral social media video is manipulated...',
        source: 'FactCheck.org',
        trustScore: 95,
        category: 'alert' as const,
        fullContent: `Fact-checking organizations have confirmed that a viral video circulating on social media platforms has been digitally manipulated and contains false information.

The video, which has been viewed over 2 million times in the past 48 hours, purports to show a government official making controversial statements during a private meeting. However, detailed analysis by multiple fact-checking organizations reveals clear signs of digital manipulation.

Evidence of manipulation includes:

• Inconsistent lighting and shadows on the subject's face
• Audio synchronization issues detected through spectral analysis
• Metadata showing the video was processed through deepfake software
• Original source footage found showing different content

The debunking was conducted by a coalition of fact-checkers including Snopes, PolitiFact, and the Associated Press Fact Check team. They used advanced forensic tools to analyze the video frame by frame.

Social media platforms have begun removing the manipulated content and adding warning labels to remaining copies. The original creator of the deepfake video has not been identified, but platforms are working with law enforcement to trace its origin.

This incident highlights the growing sophistication of misinformation campaigns and the importance of verifying content before sharing, especially during sensitive political periods.

Users are advised to check multiple reliable sources before believing or sharing viral content, and to look for verification from established fact-checking organizations.`,
        sourceUrl: 'https://factcheck.org/viral-video-debunked',
        imageUrl: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800'
      }
    ];

    // Add initial notifications
    const initialNotifications = newsItems.map((item, index) => ({
      id: `initial-${index}`,
      ...item,
      timestamp: new Date(Date.now() - (index * 3600000)) // Stagger by hours
    }));

    setNotifications(initialNotifications);
    setUnreadCount(initialNotifications.length);

    const interval = setInterval(() => {
      const randomNews = newsItems[Math.floor(Math.random() * newsItems.length)];
      const newNotification: NewsNotification = {
        id: Date.now().toString(),
        ...randomNews,
        timestamp: new Date()
      };

      setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      setUnreadCount(prev => prev + 1);
    }, 45000); // New notification every 45 seconds

    return () => clearInterval(interval);
  }, []);

  const generateIntelligentResponse = (userInput: string, language: string): string => {
    const input = userInput.toLowerCase();
    
    // News update requests
    if (input.includes('news') || input.includes('update') || input.includes('latest')) {
      const responses = {
        en: `📰 **Latest News Updates:**

🔴 **Breaking:** Climate Summit reaches historic agreement (Trust: 92%)
🔵 **Trending:** AI breakthrough shows 40% accuracy improvement (Trust: 87%)
⚠️ **Alert:** Viral misinformation video debunked by fact-checkers (Trust: 95%)

Would you like detailed analysis of any specific story?`,
        es: `📰 **Últimas Noticias:**

🔴 **Urgente:** Cumbre climática alcanza acuerdo histórico (Confianza: 92%)
🔵 **Tendencia:** Avance en IA muestra 40% mejora en precisión (Confianza: 87%)
⚠️ **Alerta:** Video viral de desinformación desmentido (Confianza: 95%)

¿Te gustaría un análisis detallado de alguna historia específica?`,
        fr: `📰 **Dernières Actualités:**

🔴 **Breaking:** Le sommet climatique atteint un accord historique (Confiance: 92%)
🔵 **Tendance:** Percée IA montre 40% d'amélioration (Confiance: 87%)
⚠️ **Alerte:** Vidéo virale de désinformation démystifiée (Confiance: 95%)

Souhaitez-vous une analyse détaillée d'une histoire spécifique?`,
        de: `📰 **Neueste Nachrichten:**

🔴 **Eilmeldung:** Klimagipfel erreicht historisches Abkommen (Vertrauen: 92%)
🔵 **Trending:** KI-Durchbruch zeigt 40% Verbesserung (Vertrauen: 87%)
⚠️ **Warnung:** Virales Desinformationsvideo entlarvt (Vertrauen: 95%)

Möchten Sie eine detaillierte Analyse einer bestimmten Geschichte?`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Fact-checking requests
    if (input.includes('fact') || input.includes('check') || input.includes('verify') || input.includes('true')) {
      const responses = {
        en: `🔍 **Fact-Checking Analysis:**

I can help verify information using our database of trusted sources:
• Cross-reference with Reuters, AP News, BBC
• Check against fact-checking organizations
• Analyze source credibility and bias
• Provide trust scores (0-100%)

Please share the claim or article you'd like me to verify!`,
        es: `🔍 **Análisis de Verificación:**

Puedo ayudar a verificar información usando nuestra base de datos:
• Referencias cruzadas con Reuters, AP News, BBC
• Verificar con organizaciones de fact-checking
• Analizar credibilidad y sesgo de fuentes
• Proporcionar puntuaciones de confianza (0-100%)

¡Comparte la afirmación o artículo que quieres verificar!`,
        fr: `🔍 **Analyse de Vérification:**

Je peux aider à vérifier les informations avec notre base de données:
• Références croisées avec Reuters, AP News, BBC
• Vérifier avec les organisations de fact-checking
• Analyser la crédibilité et le biais des sources
• Fournir des scores de confiance (0-100%)

Partagez l'affirmation ou l'article que vous souhaitez vérifier!`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Trust score requests
    if (input.includes('trust') || input.includes('score') || input.includes('reliable')) {
      const responses = {
        en: `🛡️ **Trust Score System:**

Our AI evaluates sources based on:
• **90-100%:** Highly trustworthy (Reuters, AP, BBC)
• **70-89%:** Generally reliable with minor bias
• **50-69%:** Mixed reliability, needs verification
• **Below 50%:** Questionable, requires fact-checking

Current top sources:
✅ FactCheck.org (95%)
✅ Reuters (92%)
✅ Associated Press (91%)`,
        es: `🛡️ **Sistema de Puntuación de Confianza:**

Nuestra IA evalúa fuentes basándose en:
• **90-100%:** Altamente confiable (Reuters, AP, BBC)
• **70-89%:** Generalmente confiable con sesgo menor
• **50-69%:** Confiabilidad mixta, necesita verificación
• **Menos de 50%:** Cuestionable, requiere fact-checking

Fuentes principales actuales:
✅ FactCheck.org (95%)
✅ Reuters (92%)
✅ Associated Press (91%)`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Climate/environment questions
    if (input.includes('climate') || input.includes('environment') || input.includes('carbon')) {
      const responses = {
        en: `🌍 **Climate News Analysis:**

Recent verified climate developments:
• **Historic Agreement:** 195 countries commit to 50% emission cuts by 2030
• **Funding:** $500B allocated for developing nations
• **Timeline:** Renewable transition by 2035
• **Trust Score:** 92% (verified by multiple sources)

Key sources: Reuters, UN Climate Reports, IPCC
Would you like more details on any specific aspect?`,
        es: `🌍 **Análisis de Noticias Climáticas:**

Desarrollos climáticos recientes verificados:
• **Acuerdo Histórico:** 195 países se comprometen a reducir 50% emisiones para 2030
• **Financiación:** $500B asignados para países en desarrollo
• **Cronograma:** Transición renovable para 2035
• **Puntuación de Confianza:** 92% (verificado por múltiples fuentes)`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Technology/AI questions
    if (input.includes('tech') || input.includes('ai') || input.includes('artificial intelligence')) {
      const responses = {
        en: `🤖 **Technology News Analysis:**

Latest AI developments:
• **Breakthrough:** New language model with 40% accuracy improvement
• **Features:** 50+ languages, real-time learning
• **Timeline:** Beta testing next month, public release end of year
• **Trust Score:** 87% (TechCrunch, verified sources)

Impact areas: Virtual assistants, content creation, education
Any specific tech topic you'd like to explore?`,
        es: `🤖 **Análisis de Noticias Tecnológicas:**

Últimos desarrollos en IA:
• **Avance:** Nuevo modelo de lenguaje con 40% mejora en precisión
• **Características:** 50+ idiomas, aprendizaje en tiempo real
• **Cronograma:** Pruebas beta próximo mes, lanzamiento público fin de año
• **Puntuación de Confianza:** 87% (TechCrunch, fuentes verificadas)`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // General help or greeting
    if (input.includes('help') || input.includes('hello') || input.includes('hi') || input.includes('what can you do')) {
      const responses = {
        en: `👋 **Welcome! I'm your AI News Assistant**

I can help you with:
🔍 **Latest News:** Breaking stories and updates
📊 **Fact-Checking:** Verify claims and sources
🌍 **Multi-Language:** News in 10+ languages
🛡️ **Trust Scores:** Source reliability analysis
📈 **Trend Analysis:** What's trending and why

Try asking:
• "What's the latest news?"
• "Can you fact-check this claim?"
• "Show me climate news"
• "Switch to Spanish"

What would you like to know?`,
        es: `👋 **¡Bienvenido! Soy tu Asistente de Noticias IA**

Puedo ayudarte con:
🔍 **Últimas Noticias:** Historias de última hora y actualizaciones
📊 **Verificación:** Verificar afirmaciones y fuentes
🌍 **Multi-idioma:** Noticias en más de 10 idiomas
🛡️ **Puntuaciones de Confianza:** Análisis de confiabilidad de fuentes
📈 **Análisis de Tendencias:** Qué está en tendencia y por qué

¿Qué te gustaría saber?`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Default intelligent response
    const responses = {
      en: `I understand you're asking about "${userInput}". Let me help you with that!

🔍 I can provide:
• Fact-checked information from trusted sources
• Latest news updates on this topic
• Source reliability analysis
• Multi-language support

Could you be more specific about what aspect you'd like to know? For example:
• Recent news about this topic
• Fact-checking a specific claim
• Source verification`,
      es: `Entiendo que preguntas sobre "${userInput}". ¡Déjame ayudarte con eso!

🔍 Puedo proporcionar:
• Información verificada de fuentes confiables
• Últimas noticias sobre este tema
• Análisis de confiabilidad de fuentes
• Soporte multi-idioma

¿Podrías ser más específico sobre qué aspecto te gustaría saber?`,
      fr: `Je comprends que vous demandez à propos de "${userInput}". Laissez-moi vous aider!

🔍 Je peux fournir:
• Informations vérifiées de sources fiables
• Dernières nouvelles sur ce sujet
• Analyse de fiabilité des sources
• Support multilingue`,
      de: `Ich verstehe, dass Sie nach "${userInput}" fragen. Lassen Sie mich Ihnen helfen!

🔍 Ich kann bereitstellen:
• Faktengeprüfte Informationen aus vertrauenswürdigen Quellen
• Neueste Nachrichten zu diesem Thema
• Quellenvertrauensanalyse
• Mehrsprachige Unterstützung`
    };
    
    return responses[language as keyof typeof responses] || responses.en;
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      language: selectedLanguage
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsTyping(true);

    // Generate intelligent response
    setTimeout(() => {
      const botResponse = generateIntelligentResponse(currentInput, selectedLanguage);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        language: selectedLanguage
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleNotificationClick = (news: NewsNotification) => {
    setSelectedNews(news);
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const handleNotificationBellClick = () => {
    setUnreadCount(0);
    setIsOpen(true);
  };

  return (
    <div className="relative">
      {/* News Detail Modal */}
      {selectedNews && (
        <NewsDetailModal 
          news={selectedNews} 
          onClose={() => setSelectedNews(null)} 
        />
      )}

      {/* Notification Bell */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">News Alerts</h3>
          </div>
          <button
            onClick={handleNotificationBellClick}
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
              <div 
                key={notification.id} 
                className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-pointer group"
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(notification.category)}`}>
                    {notification.category.toUpperCase()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-semibold ${getTrustScoreColor(notification.trustScore)}`}>
                      {notification.trustScore}%
                    </span>
                    <Eye className="h-4 w-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </div>
                <h4 className="font-medium text-gray-900 text-sm mb-1 group-hover:text-blue-600 transition-colors">
                  {notification.title}
                </h4>
                <p className="text-gray-600 text-xs mb-2">{notification.summary}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span className="font-medium">{notification.source}</span>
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
        <div className={`fixed bottom-4 right-4 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-40 ${
          isMinimized ? 'h-14' : 'h-[500px]'
        } transition-all duration-300`}>
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-gray-900">AI News Assistant</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div className="flex items-center space-x-1">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="text-xs border border-gray-300 rounded px-2 py-1"
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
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
              <div className="flex-1 p-4 space-y-3 overflow-y-auto h-80">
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
                      <div className="text-sm whitespace-pre-line">{message.text}</div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-3 py-2 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Bot className="h-3 w-3" />
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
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
                    disabled={!inputText.trim() || isTyping}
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