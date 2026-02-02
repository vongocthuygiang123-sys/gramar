
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAITutor } from '../../services/geminiService';
import { Message, UserLevel } from '../../types';
import Button from '../Common/Button';

interface AITutorProps {
  userLevel: UserLevel;
}

const AITutor: React.FC<AITutorProps> = ({ userLevel }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `### Chào bạn! 👋 \nTôi là **Chuyên gia Ngữ pháp AI**. Bạn cần tôi giải thích cấu trúc nào trong chương trình **${userLevel}** không? Hãy cứ hỏi nhé!` }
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
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await chatWithAITutor(userMsg, userLevel);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  // Fix: Ensure the return type is always { __html: string } for dangerouslySetInnerHTML
  const renderMarkdown = (text: string) => {
    if (typeof (window as any).marked === 'undefined') {
      return { __html: text };
    }
    return { __html: (window as any).marked.parse(text) };
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="w-[420px] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-500">
          {/* Header */}
          <div className="bg-gradient-primary p-5 flex items-center justify-between text-white shadow-lg">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center border border-white/30 shadow-inner">
                  <i className="fas fa-user-tie text-xl"></i>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="font-bold text-lg">Chuyên Gia Ngữ Pháp</h3>
                <div className="flex items-center gap-1.5 opacity-80">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                  <p className="text-[10px] uppercase tracking-wider font-bold">Hỗ trợ 24/7</p>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 w-10 h-10 flex items-center justify-center rounded-xl transition-colors">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none prose-edu'
                }`}>
                  {msg.role === 'assistant' ? (
                    <div className="prose-sm prose-slate" dangerouslySetInnerHTML={renderMarkdown(msg.content)} />
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-3xl rounded-tl-none shadow-sm border border-slate-100">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-5 border-t border-slate-100 bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
            <div className="flex gap-3">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Nhập câu hỏi hoặc cấu trúc ngữ pháp..."
                className="flex-1 px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all placeholder:text-slate-400"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-blue-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-all hover:shadow-lg hover:shadow-blue-200 active:scale-95 disabled:opacity-50"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-3 font-medium">Được cung cấp bởi Gemini AI v3.0</p>
          </div>
        </div>
      ) : (
        <div className="relative group">
           <div className="absolute -top-12 right-0 bg-white px-4 py-2 rounded-xl shadow-xl border border-slate-100 text-xs font-bold text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Cần chuyên gia hỗ trợ? 🧠
          </div>
          <button 
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-gradient-primary rounded-[2rem] shadow-2xl text-white flex items-center justify-center text-3xl hover:scale-110 hover:rotate-6 transition-all animate-float"
          >
            <i className="fas fa-graduation-cap"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default AITutor;
