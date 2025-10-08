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
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
    { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' }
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

  const generateResponse = (userInput: string, language: string): string => {
    const input = userInput.toLowerCase();
    
    // News update requests
    if (input.includes('news') || input.includes('update') || input.includes('latest') || 
        input.includes('समाचार') || input.includes('बातमी') || input.includes('સમાચાર')) {
      
      const responses = {
        en: `📰 **Latest News Updates:**

🔴 **Breaking:** Climate Summit reaches historic agreement (Trust: 92%)
🔵 **Trending:** AI breakthrough shows 40% accuracy improvement (Trust: 87%)
⚠️ **Alert:** Viral misinformation video debunked by fact-checkers (Trust: 95%)

Would you like detailed analysis of any specific story?`,
        
        hi: `📰 **नवीनतम समाचार अपडेट:**

🔴 **ब्रेकिंग:** जलवायु शिखर सम्मेलन ऐतिहासिक समझौते पर पहुंचा (विश्वसनीयता: 92%)
🔵 **ट्रेंडिंग:** AI में 40% सुधार की सफलता (विश्वसनीयता: 87%)
⚠️ **अलर्ट:** वायरल गलत जानकारी वीडियो का भंडाफोड़ (विश्वसनीयता: 95%)

क्या आप किसी विशिष्ट कहानी का विस्तृत विश्लेषण चाहते हैं?`,
        
        mr: `📰 **नवीनतम बातम्या:**

🔴 **ब्रेकिंग:** हवामान शिखर परिषदेत ऐतिहासिक करार (विश्वसनीयता: 92%)
🔵 **ट्रेंडिंग:** AI मध्ये 40% सुधारणा (विश्वसनीयता: 87%)
⚠️ **सावधानता:** व्हायरल चुकीची माहिती व्हिडिओचा पर्दाफाश (विश्वसनीयता: 95%)

तुम्हाला कोणत्याही विशिष्ट बातमीचे तपशीलवार विश्लेषण हवे आहे का?`,
        
        gu: `📰 **તાજા સમાચાર અપડેટ:**

🔴 **બ્રેકિંગ:** આબોહવા શિખર સંમેલનમાં ઐતિહાસિક કરાર (વિશ્વસનીયતા: 92%)
🔵 **ટ્રેન્ડિંગ:** AI માં 40% સુધારો (વિશ્વસનીયતા: 87%)
⚠️ **ચેતવણી:** વાયરલ ખોટી માહિતી વિડિયોનો પર્દાફાશ (વિશ્વસનીયતા: 95%)

શું તમને કોઈ ચોક્કસ વાર્તાનું વિગતવાર વિશ્લેષણ જોઈએ છે?`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Fact-checking requests
    if (input.includes('fact') || input.includes('check') || input.includes('verify') || input.includes('true') ||
        input.includes('सत्य') || input.includes('तथ्य') || input.includes('सत्यता') || input.includes('સત્ય')) {
      
      const responses = {
        en: `🔍 **Fact-Checking Analysis:**

I can help verify information using our database of trusted sources:
• Cross-reference with Reuters, AP News, BBC
• Check against fact-checking organizations
• Analyze source credibility and bias
• Provide trust scores (0-100%)

Please share the claim or article you'd like me to verify!`,
        
        hi: `🔍 **तथ्य-जांच विश्लेषण:**

मैं विश्वसनीय स्रोतों के डेटाबेस का उपयोग करके जानकारी सत्यापित करने में मदद कर सकता हूं:
• Reuters, AP News, BBC के साथ क्रॉस-रेफरेंस
• तथ्य-जांच संगठनों के साथ जांच
• स्रोत विश्वसनीयता और पूर्वाग्रह का विश्लेषण
• विश्वास स्कोर प्रदान करना (0-100%)

कृपया वह दावा या लेख साझा करें जिसे आप सत्यापित करना चाहते हैं!`,
        
        mr: `🔍 **तथ्य-तपासणी विश्लेषण:**

मी विश्वसनीय स्रोतांच्या डेटाबेसचा वापर करून माहिती सत्यापित करण्यात मदत करू शकतो:
• Reuters, AP News, BBC सह क्रॉस-रेफरन्स
• तथ्य-तपासणी संस्थांसह तपासणी
• स्रोत विश्वसनीयता आणि पूर्वग्रह विश्लेषण
• विश्वास स्कोअर प्रदान करणे (0-100%)

कृपया तो दावा किंवा लेख सामायिक करा ज्याची तुम्हाला सत्यता तपासायची आहे!`,
        
        gu: `🔍 **તથ્ય-ચકાસણી વિશ્લેષણ:**

હું વિશ્વસનીય સ્રોતોના ડેટાબેસનો ઉપયોગ કરીને માહિતી ચકાસવામાં મદદ કરી શકું છું:
• Reuters, AP News, BBC સાથે ક્રોસ-રેફરન્સ
• તથ્ય-ચકાસણી સંસ્થાઓ સાથે ચકાસણી
• સ્રોત વિશ્વસનીયતા અને પૂર્વગ્રહ વિશ્લેષણ
• વિશ્વાસ સ્કોર પ્રદાન કરવું (0-100%)

કૃપા કરીને તે દાવો અથવા લેખ શેર કરો જેની તમે ચકાસણી કરવા માંગો છો!`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Climate/environment questions
    if (input.includes('climate') || input.includes('environment') || input.includes('carbon') ||
        input.includes('जलवायु') || input.includes('पर्यावरण') || input.includes('हवामान') || input.includes('આબોહવા')) {
      
      const responses = {
        en: `🌍 **Climate News Analysis:**

Recent verified climate developments:
• **Historic Agreement:** 195 countries commit to 50% emission cuts by 2030
• **Funding:** $500B allocated for developing nations
• **Timeline:** Renewable transition by 2035
• **Trust Score:** 92% (verified by multiple sources)

Key sources: Reuters, UN Climate Reports, IPCC
Would you like more details on any specific aspect?`,
        
        hi: `🌍 **जलवायु समाचार विश्लेषण:**

हाल के सत्यापित जलवायु विकास:
• **ऐतिहासिक समझौता:** 195 देश 2030 तक 50% उत्सर्जन कटौती के लिए प्रतिबद्ध
• **फंडिंग:** विकासशील देशों के लिए $500B आवंटित
• **समयसीमा:** 2035 तक नवीकरणीय ऊर्जा संक्रमण
• **विश्वास स्कोर:** 92% (कई स्रोतों द्वारा सत्यापित)

मुख्य स्रोत: Reuters, UN Climate Reports, IPCC`,
        
        mr: `🌍 **हवामान बातम्या विश्लेषण:**

अलीकडील सत्यापित हवामान विकास:
• **ऐतिहासिक करार:** 195 देश 2030 पर्यंत 50% उत्सर्जन कपात करण्यास वचनबद्ध
• **निधी:** विकसनशील देशांसाठी $500B वाटप
• **वेळापत्रक:** 2035 पर्यंत नवीकरणीय ऊर्जा संक्रमण
• **विश्वास स्कोअर:** 92% (अनेक स्रोतांनी सत्यापित)

मुख्य स्रोत: Reuters, UN Climate Reports, IPCC`,
        
        gu: `🌍 **આબોહવા સમાચાર વિશ્લેષણ:**

તાજેતરના ચકાસાયેલા આબોહવા વિકાસ:
• **ઐતિહાસિક કરાર:** 195 દેશો 2030 સુધીમાં 50% ઉત્સર્જન ઘટાડવા માટે પ્રતિબદ્ધ
• **ફંડિંગ:** વિકાસશીલ દેશો માટે $500B ફાળવણી
• **સમયપત્રક:** 2035 સુધીમાં નવીકરણીય ઊર્જા સંક્રમણ
• **વિશ્વાસ સ્કોર:** 92% (અનેક સ્રોતો દ્વારા ચકાસાયેલ)

મુખ્ય સ્રોતો: Reuters, UN Climate Reports, IPCC`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // Technology/AI questions
    if (input.includes('tech') || input.includes('ai') || input.includes('artificial intelligence') ||
        input.includes('तकनीक') || input.includes('एआई') || input.includes('तंत्रज्ञान') || input.includes('ટેકનોલોજી')) {
      
      const responses = {
        en: `🤖 **Technology News Analysis:**

Latest AI developments:
• **Breakthrough:** New language model with 40% accuracy improvement
• **Features:** 50+ languages, real-time learning
• **Timeline:** Beta testing next month, public release end of year
• **Trust Score:** 87% (TechCrunch, verified sources)

Impact areas: Virtual assistants, content creation, education
Any specific tech topic you'd like to explore?`,
        
        hi: `🤖 **प्रौद्योगिकी समाचार विश्लेषण:**

नवीनतम AI विकास:
• **सफलता:** 40% सटीकता सुधार के साथ नया भाषा मॉडल
• **विशेषताएं:** 50+ भाषाएं, रियल-टाइम लर्निंग
• **समयसीमा:** अगले महीने बीटा टेस्टिंग, साल के अंत में सार्वजनिक रिलीज
• **विश्वास स्कोर:** 87% (TechCrunch, सत्यापित स्रोत)

प्रभाव क्षेत्र: वर्चुअल असिस्टेंट, कंटेंट क्रिएशन, शिक्षा`,
        
        mr: `🤖 **तंत्रज्ञान बातम्या विश्लेषण:**

नवीनतम AI विकास:
• **यश:** 40% अचूकता सुधारणासह नवीन भाषा मॉडेल
• **वैशिष्ट्ये:** 50+ भाषा, रिअल-टाइम शिकणे
• **वेळापत्रक:** पुढील महिन्यात बीटा चाचणी, वर्षाच्या शेवटी सार्वजनिक प्रकाशन
• **विश्वास स्कोअर:** 87% (TechCrunch, सत्यापित स्रोत)

प्रभाव क्षेत्रे: व्हर्च्युअल असिस्टंट, कंटेंट निर्मिती, शिक्षण`,
        
        gu: `🤖 **ટેકનોલોજી સમાચાર વિશ્લેષણ:**

તાજેતરના AI વિકાસ:
• **સફળતા:** 40% ચોકસાઈ સુધારા સાથે નવું ભાષા મોડેલ
• **લક્ષણો:** 50+ ભાષાઓ, રીઅલ-ટાઇમ લર્નિંગ
• **સમયપત્રક:** આવતા મહિને બીટા ટેસ્ટિંગ, વર્ષના અંતે પબ્લિક રિલીઝ
• **વિશ્વાસ સ્કોર:** 87% (TechCrunch, ચકાસાયેલ સ્રોતો)

અસર ક્ષેત્રો: વર્ચ્યુઅલ આસિસ્ટન્ટ, કન્ટેન્ટ ક્રિએશન, શિક્ષણ`
      };
      return responses[language as keyof typeof responses] || responses.en;
    }

    // General help or greeting
    if (input.includes('help') || input.includes('hello') || input.includes('hi') || input.includes('what can you do') ||
        input.includes('मदद') || input.includes('नमस्ते') || input.includes('हैलो') || input.includes('मदत') || 
        input.includes('नमस्कार') || input.includes('મદદ') || input.includes('હેલો')) {
      
      const responses = {
        en: `👋 **Welcome! I'm your AI News Assistant**

I can help you with:
🔍 **Latest News:** Breaking stories and updates
📊 **Fact-Checking:** Verify claims and sources
🌍 **Multi-Language:** News in 4 languages
🛡️ **Trust Scores:** Source reliability analysis
📈 **Trend Analysis:** What's trending and why

Try asking:
• "What's the latest news?"
• "Can you fact-check this claim?"
• "Show me climate news"
• "Switch to Hindi"

What would you like to know?`,
        
        hi: `👋 **स्वागत है! मैं आपका AI समाचार सहायक हूं**

मैं आपकी मदद कर सकता हूं:
🔍 **नवीनतम समाचार:** ब्रेकिंग स्टोरीज और अपडेट
📊 **तथ्य-जांच:** दावों और स्रोतों की सत्यता जांचना
🌍 **बहुभाषी:** 4 भाषाओं में समाचार
🛡️ **विश्वास स्कोर:** स्रोत विश्वसनीयता विश्लेषण
📈 **ट्रेंड विश्लेषण:** क्या ट्रेंड में है और क्यों

पूछने की कोशिश करें:
• "नवीनतम समाचार क्या हैं?"
• "क्या आप इस दावे की तथ्य-जांच कर सकते हैं?"
• "मुझे जलवायु समाचार दिखाएं"

आप क्या जानना चाहते हैं?`,
        
        mr: `👋 **स्वागत आहे! मी तुमचा AI बातमी सहाय्यक आहे**

मी तुमची मदत करू शकतो:
🔍 **नवीनतम बातम्या:** ब्रेकिंग स्टोरीज आणि अपडेट्स
📊 **तथ्य-तपासणी:** दावे आणि स्रोतांची सत्यता तपासणे
🌍 **बहुभाषिक:** 4 भाषांमध्ये बातम्या
🛡️ **विश्वास स्कोअर:** स्रोत विश्वसनीयता विश्लेषण
📈 **ट्रेंड विश्लेषण:** काय ट्रेंडिंग आहे आणि का

विचारण्याचा प्रयत्न करा:
• "नवीनतम बातम्या काय आहेत?"
• "तुम्ही या दाव्याची तथ्य-तपासणी करू शकता का?"
• "मला हवामान बातम्या दाखवा"

तुम्हाला काय जाणून घ्यायचे आहे?`,
        
        gu: `👋 **સ્વાગત છે! હું તમારો AI સમાચાર સહાયક છું**

હું તમારી મદદ કરી શકું છું:
🔍 **તાજા સમાચાર:** બ્રેકિંગ સ્ટોરીઝ અને અપડેટ્સ
📊 **તથ્ય-ચકાસણી:** દાવાઓ અને સ્રોતોની ચકાસણી
🌍 **બહુભાષી:** 4 ભાષાઓમાં સમાચાર
🛡️ **વિશ્વાસ સ્કોર:** સ્રોત વિશ્વસનીયતા વિશ્લેષણ
📈 **ટ્રેન્ડ વિશ્લેષણ:** શું ટ્રેન્ડિંગ છે અને શા માટે

પૂછવાનો પ્રયાસ કરો:
• "તાજા સમાચાર શું છે?"
• "શું તમે આ દાવાની તથ્ય-ચકાસણી કરી શકો છો?"
• "મને આબોહવા સમાચાર બતાવો"

તમે શું જાણવા માંગો છો?`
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
      
      hi: `मैं समझ गया कि आप "${userInput}" के बारे में पूछ रहे हैं। मैं इसमें आपकी मदद करता हूं!

🔍 मैं प्रदान कर सकता हूं:
• विश्वसनीय स्रोतों से तथ्य-जांची गई जानकारी
• इस विषय पर नवीनतम समाचार अपडेट
• स्रोत विश्वसनीयता विश्लेषण
• बहुभाषी समर्थन

क्या आप अधिक विशिष्ट हो सकते हैं कि आप किस पहलू के बारे में जानना चाहते हैं?`,
      
      mr: `मला समजले की तुम्ही "${userInput}" बद्दल विचारत आहात. मी यात तुमची मदत करतो!

🔍 मी प्रदान करू शकतो:
• विश्वसनीय स्रोतांकडून तथ्य-तपासलेली माहिती
• या विषयावर नवीनतम बातम्या अपडेट्स
• स्रोत विश्वसनीयता विश्लेषण
• बहुभाषिक समर्थन

तुम्ही कोणत्या पैलूबद्दल जाणून घेऊ इच्छिता याबद्दल अधिक विशिष्ट असू शकता का?`,
      
      gu: `હું સમજી ગયો કે તમે "${userInput}" વિશે પૂછી રહ્યા છો. હું આમાં તમારી મદદ કરું છું!

🔍 હું પ્રદાન કરી શકું છું:
• વિશ્વસનીય સ્રોતોમાંથી તથ્ય-ચકાસાયેલી માહિતી
• આ વિષય પર તાજા સમાચાર અપડેટ્સ
• સ્રોત વિશ્વસનીયતા વિશ્લેષણ
• બહુભાષી સપોર્ટ

તમે કયા પાસા વિશે જાણવા માંગો છો તે વિશે વધુ ચોક્કસ હોઈ શકો છો?`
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
      const botResponse = generateResponse(currentInput, selectedLanguage);
      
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