
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '../types';
import { getChatResponse } from '../services/geminiService';
import PageLayout from '../components/PageLayout';

const ChatAssistantPage: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatContainerRef.current?.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
    });
  }, [messages]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // Fix: Pass the message history *before* the new user message, and the new message content separately.
      const responseContent = await getChatResponse(messages, currentInput);
      const modelMessage: ChatMessage = { id: Date.now().toString() + '-ai', role: 'model', content: responseContent };
      setMessages(prev => [...prev.filter(m => m.id !== userMessage.id), userMessage, modelMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { id: Date.now().toString() + '-err', role: 'model', content: "Sorry, I'm having trouble connecting. Please try again." };
      setMessages(prev => [...prev.filter(m => m.id !== userMessage.id), userMessage, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageLayout>
      <div className="flex flex-col h-[calc(100vh-150px)] max-w-3xl mx-auto bg-white/5 rounded-2xl shadow-lg border border-white/10">
        <div className="p-4 border-b border-white/10 text-center">
            <h1 className="text-2xl font-bold">AI Chat Assistant</h1>
            <p className="text-sm text-gray-400">Ask me anything about your travel plans!</p>
        </div>
        <div ref={chatContainerRef} className="flex-1 p-6 space-y-4 overflow-y-auto">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, x: msg.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-md p-3 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`}>
                  <p className="text-white whitespace-pre-wrap">{msg.content}</p>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start">
                <div className="p-3 rounded-2xl bg-gray-700 rounded-bl-none flex items-center space-x-2">
                  <motion.div animate={{ scale: [1, 1.2, 1]}} transition={{duration: 0.5, repeat: Infinity}} className="w-2 h-2 bg-gray-400 rounded-full"></motion.div>
                  <motion.div animate={{ scale: [1, 1.2, 1]}} transition={{duration: 0.5, repeat: Infinity, delay: 0.1}} className="w-2 h-2 bg-gray-400 rounded-full"></motion.div>
                  <motion.div animate={{ scale: [1, 1.2, 1]}} transition={{duration: 0.5, repeat: Infinity, delay: 0.2}} className="w-2 h-2 bg-gray-400 rounded-full"></motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <div className="p-4 border-t border-white/10">
          <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask 'Best cafes in Manali?'"
              className="flex-1 bg-gray-800 border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              disabled={isLoading}
            />
            <motion.button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold p-3 rounded-full shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
            </motion.button>
          </form>
        </div>
      </div>
    </PageLayout>
  );
};

export default ChatAssistantPage;
