import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaRobot, FaPaperPlane, FaTimes, FaSpinner, FaChevronUp } from 'react-icons/fa';

// Custom agriculture loading phrases for maximum premium feel
const loadingPhrases = [
  'Analyzing crop symptoms...',
  'Consulting soil nutrient database...',
  'Calculating fertilizer application rates...',
  'Formulating eco-friendly recommendations...',
  'Diagnosing botanical pathogens...'
];

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'ai',
      text: "Hello! I am your **AI Soil & Fertilizer Advisor**. 🌾\n\nTell me about your crop, soil issues, or pest symptoms, and I will instantly recommend the exact solutions you need!",
      recommendations: []
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Advisor is thinking...');

  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-ai-chatbot', handleOpen);
    return () => window.removeEventListener('open-ai-chatbot', handleOpen);
  }, []);

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        const randomPhrase = loadingPhrases[Math.floor(Math.random() * loadingPhrases.length)];
        setLoadingText(randomPhrase);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  // Scroll chat window to bottom on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isOpen]);

  const handleSuggestionClick = (suggestionText) => {
    sendMessage(suggestionText);
  };

  const sendMessage = async (textToSend) => {
    const activeText = textToSend || message;
    if (!activeText.trim()) return;

    // Clear input if sending from textbox
    if (!textToSend) setMessage('');

    // Add user message to history
    const updatedHistory = [...chatHistory, { sender: 'user', text: activeText }];
    setChatHistory(updatedHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: activeText,
          history: updatedHistory.slice(-6).map(msg => ({
            sender: msg.sender,
            text: msg.text
          }))
        })
      });

      const data = await response.json();
      
      setChatHistory(prev => [...prev, {
        sender: 'ai',
        text: data.text,
        recommendations: data.recommendations || []
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setChatHistory(prev => [...prev, {
        sender: 'ai',
        text: "I am having trouble connecting to the agronomy server. Please check your internet connection or try again later.",
        recommendations: []
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecommendationClick = (productName) => {
    // Navigate to Search results page on the frontend
    const keyword = productName.replace(/(\d+%).*/, '$1').trim(); // Shorten query for better search matches
    navigate(`/search/${encodeURIComponent(keyword)}`);
    setIsOpen(false); // Close chatbot to show results clearly
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all duration-300 transform hover:scale-110 flex items-center justify-center relative group"
          style={{ width: '60px', height: '60px' }}
        >
          {/* Animated pulsing outer ring */}
          <span className="absolute inset-0 rounded-full bg-primary opacity-40 animate-ping"></span>
          
          <FaRobot size={26} className="relative z-10 text-white group-hover:rotate-12 transition-transform" />
          
          {/* Tooltip */}
          <span className="absolute right-16 bg-gray-900 text-white text-xs font-bold py-2 px-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            💬 Ask AI Advisor
          </span>
        </button>
      )}

      {/* Expanded Chat Window */}
      {isOpen && (
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100 flex flex-col transition-all duration-300 transform scale-100 opacity-100 overflow-hidden w-96 h-[550px]"
          style={{
            maxWidth: 'calc(100vw - 32px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
          }}
        >
          {/* Chat Window Header */}
          <div className="bg-gradient-to-r from-primary-dark via-primary to-green-600 text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                <FaRobot size={22} className="text-white animate-bounce" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm tracking-wide">AI SOIL & CROP ADVISOR</h3>
                <p className="text-xs text-green-100 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block mr-1.5 animate-pulse"></span>
                  Active Agricultural Expert
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <FaTimes size={18} />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-green-50/20 to-transparent">
            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {/* Bubble Container */}
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 shadow-sm text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-secondary text-white rounded-tr-none font-medium'
                      : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {/* Clean text formatting with basic markdown bold support */}
                  <p className="whitespace-pre-line">
                    {msg.text.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="font-extrabold text-primary-dark">{part}</strong> : part)}
                  </p>

                  {/* Recommendations Cards list */}
                  {msg.recommendations && msg.recommendations.length > 0 && (
                    <div className="mt-3.5 space-y-2 border-t pt-3 border-gray-100">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Recommended Products:</p>
                      {msg.recommendations.map((prod, pIdx) => (
                        <div
                          key={pIdx}
                          onClick={() => handleRecommendationClick(prod.name)}
                          className="bg-green-50/70 hover:bg-green-100 border border-green-100 p-2.5 rounded-xl cursor-pointer transition-all flex items-center space-x-3 group active:scale-95"
                        >
                          {prod.url && (
                            <img
                              src={prod.url}
                              alt={prod.name}
                              className="w-10 h-10 object-cover rounded-lg shadow-sm bg-white"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-black text-gray-900 truncate group-hover:text-primary transition-colors">
                              {prod.name}
                            </h4>
                            <p className="text-[10px] text-gray-500 truncate">
                              Click to view details & buy
                            </p>
                          </div>
                          <FaChevronUp className="rotate-90 text-green-500 text-xs shrink-0 transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* Timestamp or sender badge */}
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.sender === 'user' ? 'You' : 'AI Advisor'}
                </span>
              </div>
            ))}

            {/* Spinner when waiting for reply */}
            {isLoading && (
              <div className="flex flex-col items-start">
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center space-x-3">
                  <FaSpinner className="text-primary animate-spin" size={16} />
                  <span className="text-xs text-gray-500 font-medium animate-pulse">{loadingText}</span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          {chatHistory.length === 1 && (
            <div className="p-3 border-t border-gray-50 bg-gray-50/40 flex flex-wrap gap-2 justify-center">
              {[
                { label: '🌿 Nitrogen Boost', q: 'What fertilizer is best for green leaves?' },
                { label: '🪱 Soil Fertility', q: 'How can I organically improve soil biology?' },
                { label: '🛡️ Tomato Pests', q: 'How do I protect my tomatoes from sucking pests?' }
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(chip.q)}
                  className="bg-white hover:bg-green-50 text-gray-600 hover:text-primary text-[11px] font-bold py-1.5 px-2.5 rounded-full border border-gray-200 hover:border-primary-light transition-all flex items-center space-x-1"
                >
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Input Footer Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-gray-100 bg-white flex items-center space-x-2"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about soil, crop bugs, or plant growth..."
              className="flex-1 p-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              className="bg-primary text-white p-2.5 rounded-xl hover:bg-green-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 shrink-0 shadow-md"
            >
              <FaPaperPlane size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIChatbot;
