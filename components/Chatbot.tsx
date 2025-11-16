import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { useLanguage } from '../contexts/LanguageContext';
import Icon from './Icon';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const Chatbot: React.FC = () => {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { text: t('welcomeMessage'), sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<Chat | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (process.env.API_KEY) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const systemInstruction = "أنت مساعد ودود ومفيد لمشروع Offline-Me. هدفك هو تقديم الدعم والمعلومات حول العافية الرقمية، وإدمان الشاشة، وإيجاد توازن صحي مع التكنولوجيا. أجب عن الأسئلة بناءً على هذا السياق. حافظ على إجاباتك موجزة وداعمة، واستخدم نبرة متعاطفة. يجب أن تكون ردودك باللغة العربية.";
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: systemInstruction,
        }
      });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 1) {
        scrollToBottom();
    }
  }, [messages]);

  const handleSendMessage = async (prompt: string) => {
    if (!prompt.trim() || isLoading) return;

    const userMessage: Message = { text: prompt, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // FIX: Immediately move focus to a non-interactive part of the chatbot.
    // This prevents the browser from searching for the next focusable element (the studio).
    chatContainerRef.current?.focus();

    if (!process.env.API_KEY || !chatRef.current) {
      const errorMessage: Message = { text: "AI features are disabled. API Key is not configured.", sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
      inputRef.current?.focus();
      return;
    }

    try {
      const response = await chatRef.current.sendMessage({ message: prompt });
      const botMessage: Message = { text: response.text, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error with Gemini API:', error);
      const errorMessage: Message = { text: 'Sorry, I\'m having trouble connecting right now. Please try again later.', sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      // Return focus to the input field for the next message.
      inputRef.current?.focus();
    }
  };
  
  const faqs: string[] = t('faqs');

  return (
    <div className="max-w-5xl mx-auto my-16 bg-surface/50 backdrop-blur-lg border border-border-light rounded-2xl shadow-xl p-6 md:p-8 transition-all duration-300 transform hover:-translate-y-1">
        <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Icon name="bot-stars" className="h-20 w-20" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark uppercase tracking-wider">{t('chatbotTitle')}</h2>
            <p className="mt-2 text-lg text-text-light">{t('chatbotSubtitle')}</p>
        </div>
        <div>
            <div 
              ref={chatContainerRef}
              tabIndex={-1} // Make this programmatically focusable
              className="h-80 overflow-y-auto mb-4 p-4 space-y-4 bg-black/20 rounded-lg focus:outline-none"
            >
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.sender === 'bot' && (
                            <div 
                              style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
                              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            >
                                <Icon name="bot-stars" className="h-5 w-5" />
                            </div>
                        )}
                        <div className={`max-w-lg p-3 rounded-xl ${msg.sender === 'user' ? 'bg-teal text-white rounded-br-none' : 'bg-gray-800 text-text-dark rounded-bl-none'}`}>
                        {msg.text}
                        </div>
                         {msg.sender === 'user' && (
                            <div 
                              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-700"
                            >
                                <Icon name="user" className="h-5 w-5 text-gray-400" />
                            </div>
                        )}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-3 justify-start">
                        <div 
                          style={{backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0) 100%)'}}
                          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        >
                           <Icon name="bot-stars" className="h-5 w-5" />
                        </div>
                        <div className="max-w-lg p-3 rounded-xl bg-gray-800 text-text-dark rounded-bl-none">
                            <span className="animate-pulse">...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
                {faqs.map((faq, index) => (
                    <button key={index} onClick={() => handleSendMessage(faq)} className="text-sm bg-gray-800 hover:bg-gray-700 text-text-light font-semibold py-1 px-4 rounded-full transition-colors duration-200">
                        {faq}
                    </button>
                ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }} className="flex gap-2">
                <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('inputPlaceholder')}
                className="flex-grow bg-gray-900/50 border border-border-light text-text-dark rounded-lg p-3 focus:ring-2 focus:ring-teal focus:outline-none"
                disabled={isLoading}
                />
                <button 
                    type="submit" 
                    disabled={isLoading || !input.trim()} 
                    className="bg-gradient-to-r from-teal to-violet text-white font-bold py-3 px-5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-teal/40 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none">
                    {t('sendButton')}
                </button>
            </form>
        </div>
    </div>
  );
};

export default Chatbot;