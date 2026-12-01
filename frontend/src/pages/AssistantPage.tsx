import React, { useState } from 'react';
import { apiClient } from '../services/api';
import { MessageSquareText, Send, Bot, User, Sparkles } from 'lucide-react';

export const AssistantPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; metrics?: any; disclaimer?: string }>>([
    {
      sender: 'bot',
      text: "Namaste! I am your JanDrishti AI Governance Assistant. I can analyze CM Helpline 181 grievance patterns, explain root causes, and recommend preventive actions across Madhya Pradesh departments. How can I assist you today?",
      disclaimer: "Connected to synthetic grievance database (550 records)."
    }
  ]);

  const presetQueries = [
    "Which district has the highest recurring water complaints?",
    "Why are pension-related complaints increasing in Gwalior?",
    "Show the top five emerging grievance clusters.",
    "What preventive actions should the electricity department prioritize?",
    "Compare Indore and Bhopal grievance trends."
  ];

  const handleSend = async (textToSend?: string) => {
    const q = textToSend || query;
    if (!q.trim()) return;

    const newMsgs = [...messages, { sender: 'user' as const, text: q }];
    setMessages(newMsgs);
    if (!textToSend) setQuery('');
    setLoading(true);

    const res = await apiClient.askAssistant(q);
    setMessages([...newMsgs, {
      sender: 'bot',
      text: res.answer,
      metrics: res.metrics,
      disclaimer: res.disclaimer
    }]);
    setLoading(false);
  };

  return (
    <div className="space-y-6 pb-12 h-[calc(100vh-7rem)] flex flex-col">
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-[#14243A] text-white p-6 rounded-2xl shadow-lg shrink-0">
        <div className="flex items-center space-x-2 text-xs text-blue-300 font-semibold uppercase tracking-wider mb-1">
          <MessageSquareText className="w-4 h-4" /> AI Governance Natural-Language Assistant
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Officer Intelligence Chatbot</h2>
        <p className="text-slate-300 text-sm mt-1">
          Ask analytical questions about district grievance patterns, root causes, and preventive interventions in Hindi or English.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Preset Queries Sidebar */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-200 flex flex-col space-y-3 shrink-0 lg:h-full">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Suggested Officer Queries</span>
          </div>
          <div className="space-y-2 overflow-y-auto flex-1">
            {presetQueries.map((pq, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(pq)}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs text-slate-800 font-medium transition-colors"
              >
                "{pq}"
              </button>
            ))}
          </div>
        </div>

        {/* Chat Box */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-xs border border-slate-200 flex flex-col h-full">
          <div className="p-4 border-b border-slate-200 font-bold text-slate-800 flex items-center justify-between">
            <span>JanDrishti Assistant Session</span>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">Model Active</span>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' ? 'bg-blue-600 text-white font-bold text-xs' : 'bg-slate-800 text-white'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-xl p-4 rounded-2xl text-sm ${
                  msg.sender === 'user' ? 'bg-blue-600 text-white rounded-tr-xs' : 'bg-slate-100 text-slate-800 rounded-tl-xs'
                }`}>
                  <p className="leading-relaxed">{msg.text}</p>
                  {msg.metrics && Object.keys(msg.metrics).length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 grid grid-cols-2 gap-2 text-xs">
                      {Object.entries(msg.metrics).map(([k, v]: [string, any]) => (
                        <div key={k} className="bg-white/80 p-2 rounded-lg text-slate-800">
                          <span className="text-slate-500 block text-[10px] uppercase font-semibold">{k.replace('_', ' ')}</span>
                          <strong className="text-blue-700">{typeof v === 'object' ? JSON.stringify(v) : String(v)}</strong>
                        </div>
                      ))}
                    </div>
                  )}
                  {msg.disclaimer && (
                    <div className="mt-2 text-[10px] text-slate-500 italic">
                      {msg.disclaimer}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs italic">
                <Bot className="w-4 h-4 animate-spin text-blue-600" />
                <span>JanDrishti AI is querying analytical models...</span>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-200 bg-slate-50 rounded-b-xl">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
              <input
                type="text"
                placeholder="Ask about district trends, root causes, or preventive actions..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 shadow-xs"
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-semibold text-sm flex items-center space-x-2 shadow-sm transition-colors"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
