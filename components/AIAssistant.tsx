
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, User, Bot } from 'lucide-react';
import { getAIResponse } from '../geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: 'Welcome to TNPVC Interiors. I am your premium design consultant. How can I assist you with your professional PVC project today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    const botMsg = await getAIResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botMsg || 'I encountered an issue. Please try again or contact our team directly.' }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Button - Reduced to Small Scale */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-32 right-6 w-12 h-12 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] text-white rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(93,95,239,0.4)] z-50 hover:scale-110 active:scale-90 transition-all group border border-white/20"
      >
        <Sparkles size={22} className="group-hover:rotate-12 transition-transform drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[420px] sm:h-[650px] bg-[#0A0F1E] z-[60] flex flex-col shadow-[0_30px_80px_rgba(0,0,0,0.9)] sm:rounded-[3rem] border border-white/10 overflow-hidden animate-in slide-in-from-bottom-12 duration-500">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#161D2F] to-[#0A0F1E] p-8 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-5">
              <div 
                className="w-14 h-14 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] rounded-2xl flex flex-col items-center justify-center p-1 border border-white/20 shadow-lg"
                style={{ borderRadius: '0% 50% 50% 50%' }}
              >
                <span className="text-white font-black text-[10px] leading-none">TN-PVC</span>
              </div>
              <div>
                <h3 className="text-white text-lg font-black tracking-tight">Enterprise AI</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                  <span className="text-[10px] text-[#5D5FEF] font-black tracking-[0.25em] uppercase">Consultant Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all">
              <X size={26} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar bg-[#0A0F1E] bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:25px_25px]">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-6 rounded-[2rem] text-[13px] leading-relaxed shadow-3xl relative ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-[#5D5FEF] to-[#25006E] text-white rounded-tr-none border border-white/10' 
                    : 'bg-[#161D2F] text-slate-200 border border-white/10 rounded-tl-none'
                }`}>
                  <div className={`flex items-center gap-2 mb-3 font-black uppercase tracking-[0.2em] text-[9px] ${m.role === 'user' ? 'text-white/60' : 'text-[#5D5FEF]'}`}>
                    {m.role === 'user' ? <><User size={12} /> Client Port</> : <><Bot size={12} /> Design Core</>}
                  </div>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#161D2F] p-6 rounded-[2rem] shadow-3xl border border-white/10 flex gap-3">
                  <div className="w-2.5 h-2.5 bg-[#5D5FEF] rounded-full animate-bounce"></div>
                  <div className="w-2.5 h-2.5 bg-[#5D5FEF] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2.5 h-2.5 bg-[#5D5FEF] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-8 bg-[#161D2F] border-t border-white/10 flex gap-5">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query our design catalog..."
              className="flex-1 bg-[#0A0F1E] border border-white/5 px-8 py-5 rounded-3xl text-sm text-white focus:outline-none focus:ring-4 focus:ring-[#5D5FEF]/20 transition-all shadow-inner placeholder-slate-800"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="w-16 h-16 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] text-white rounded-[1.5rem] flex items-center justify-center disabled:opacity-20 shadow-3xl active:scale-90 transition-all group"
            >
              <Send size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
