import React, { useState } from 'react';
import { Send, Bot, Sparkles, Database } from 'lucide-react';
import { cn } from '../lib/utils';

export const Data = () => {
  const [messages, setMessages] = useState([
    { role: 'agent', content: 'Hello! I am Mantic, your data agent. How can I help you analyze your pipeline data today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
        setMessages(prev => [...prev, { role: 'agent', content: "I've analyzed the ingestion logs. It looks like we processed 14,200 invoices yesterday with a 99.8% success rate." }]);
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
      {/* Chat Interface */}
      <div className="lg:col-span-1 glass-panel rounded-2xl flex flex-col overflow-hidden">
        <div className="p-4 border-b border-glass-border bg-white/5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <h3 className="font-semibold">Mantic Agent</h3>
        </div>
        
        <div className="flex-1 p-4 overflow-auto space-y-4">
            {messages.map((msg, i) => (
                <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
                    <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        msg.role === 'agent' ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"
                    )}>
                        {msg.role === 'agent' ? <Bot className="w-4 h-4" /> : <div className="text-xs font-bold">ME</div>}
                    </div>
                    <div className={cn(
                        "p-3 rounded-2xl text-sm max-w-[80%]",
                        msg.role === 'agent' ? "bg-white/5 text-slate-300 rounded-tl-none" : "bg-blue-600 text-white rounded-tr-none"
                    )}>
                        {msg.content}
                    </div>
                </div>
            ))}
        </div>

        <div className="p-4 border-t border-glass-border">
            <div className="relative">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Ask a question..."
                    className="w-full bg-[#020617] border border-slate-700 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button onClick={handleSend} className="absolute right-2 top-2 p-1.5 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors">
                    <Send className="w-4 h-4 text-white" />
                </button>
            </div>
        </div>
      </div>

      {/* Data Explorer */}
      <div className="lg:col-span-2 glass-panel rounded-2xl flex flex-col overflow-hidden">
         <div className="p-4 border-b border-glass-border bg-white/5 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold">Processed Records (BigQuery)</h3>
        </div>
        <div className="flex-1 overflow-auto p-4">
            <table className="w-full text-sm text-left text-slate-400">
                <thead className="text-xs uppercase bg-white/5 text-slate-300">
                    <tr>
                        <th className="px-6 py-3 rounded-l-lg">ID</th>
                        <th className="px-6 py-3">Vendor</th>
                        <th className="px-6 py-3">Amount</th>
                        <th className="px-6 py-3">Status</th>
                        <th className="px-6 py-3 rounded-r-lg">Date</th>
                    </tr>
                </thead>
                <tbody>
                    {[...Array(8)].map((_, i) => (
                        <tr key={i} className="border-b border-glass-border hover:bg-white/5 transition-colors">
                             <td className="px-6 py-4 font-mono">INV-2024-00{i+1}</td>
                             <td className="px-6 py-4">Acme Corp Ltd</td>
                             <td className="px-6 py-4 text-white font-medium">$ {(Math.random() * 10000).toFixed(2)}</td>
                             <td className="px-6 py-4">
                                <span className="px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs">Processed</span>
                             </td>
                             <td className="px-6 py-4">2024-01-15</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
