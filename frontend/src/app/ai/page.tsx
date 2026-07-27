"use client";
import React, { useState } from 'react';
import { Bot, Send, User, Sparkles, Code2, ShieldAlert } from 'lucide-react';

export default function AIConsultantPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! I am your Nexus Go Engineering Consultant. I've analyzed your repository architecture, dependencies, and commit history. How can I help you improve your codebase today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput("");
    setIsTyping(true);
    
    // Mock response for MVP
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: "Based on my semantic analysis of the codebase, I see you are querying about the authentication flow. The `core/auth.py` file has high complexity (42) and high churn. I strongly recommend applying the Dependency Inversion Principle to decouple the token verification logic from your route handlers. This will immediately reduce your Technical Debt score and improve testability." }]);
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-5xl mx-auto">
      <header className="pb-4 border-b border-neutral-800/50 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <Bot className="text-indigo-400" size={32} />
            AI Consultant
          </h1>
          <p className="text-neutral-400 mt-1 text-sm">Context-aware refactoring advice powered by Vector Search.</p>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-medium text-emerald-400">Context Loaded</span>
        </div>
      </header>
      
      <div className="flex-1 overflow-y-auto py-6 space-y-6 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-4 ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
              msg.role === 'assistant' 
                ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' 
                : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
            }`}>
              {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
            </div>
            
            <div className={`max-w-[80%] rounded-2xl p-5 ${
              msg.role === 'assistant'
                ? 'bg-neutral-900/60 border border-neutral-800/80 text-neutral-200 shadow-sm'
                : 'bg-indigo-600 text-white shadow-md'
            }`}>
              <p className="leading-relaxed text-sm">{msg.content}</p>
              
              {msg.role === 'assistant' && i > 0 && (
                <div className="mt-4 pt-4 border-t border-neutral-800/50 flex flex-wrap gap-3">
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors">
                        <Code2 size={14} /> View Code References
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors">
                        <ShieldAlert size={14} /> Analyze Risk Impact
                    </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex gap-4">
             <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
               <Bot size={20} />
             </div>
             <div className="bg-neutral-900/60 border border-neutral-800/80 rounded-2xl p-5 flex items-center gap-2">
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
               <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
             </div>
           </div>
        )}
      </div>
      
      <div className="pt-4 border-t border-neutral-800/50 pb-2">
        <form onSubmit={handleSend} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask for refactoring advice, design pattern suggestions, or code explanations..." 
            className="w-full bg-neutral-900/80 border border-neutral-800 rounded-xl px-5 py-4 pr-14 text-sm text-neutral-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder-neutral-500 shadow-inner"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-3 top-3 p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white transition-colors"
          >
            <Send size={18} className="translate-x-[-1px] translate-y-[1px]" />
          </button>
        </form>
        <div className="flex justify-center items-center gap-2 mt-3 text-xs text-neutral-500">
            <Sparkles size={12} className="text-indigo-400" />
            AI responses are based on semantic search over your repository's AST and Git history.
        </div>
      </div>
    </div>
  );
}
