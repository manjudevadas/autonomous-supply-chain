import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, Sparkles, Bot, User } from 'lucide-react';
import './RightAgentPanel.css';

const agentConfigs = {
  default: { name: 'PI Council', role: 'Master Agent', color: 'blue', desc: 'Connected to Master Ledger (SAP, SFDC, Netsuite)' },
  sales: { name: 'Ron', role: 'Sales Agent', color: 'blue', desc: 'Predicting demand & SFDC pipeline for Arista Switches' },
  plan: { name: 'Cassie', role: 'Planning Agent', color: 'purple', desc: 'Orchestrating S&OP and DCS-7050X Inventory' },
  source: { name: 'Sam', role: 'Sourcing Agent', color: 'orange', desc: 'Managing supplier lead times for optics' },
  make: { name: 'Bob', role: 'Make Agent', color: 'green', desc: 'Tracking SAP S4 Production Yield' },
  deliver: { name: 'Leo', role: 'Delivery Agent', color: 'blue', desc: 'Optimizing logistics for Arista 7800R routers' },
  return: { name: 'Rachel', role: 'Returns Agent', color: 'orange', desc: 'Managing RMAs bridging SFDC and Netsuite' },
  finance: { name: 'Alex', role: 'Finance Agent', color: 'purple', desc: 'Calculating margin vectors in Netsuite' },
  csco: { name: 'Cassie & Sam', role: 'Supply Chain Sync', color: 'green', desc: 'Executive Supply Chain tracking' },
  'vp-sales': { name: 'Ron', role: 'VP Sales Assistant', color: 'blue', desc: 'SFDC Bookings & Pipeline velocity' },
  cfo: { name: 'Alex', role: 'CFO Assistant', color: 'purple', desc: 'Enterprise Margin & Spend analytics' }
};

const RightAgentPanel = () => {
  const location = useLocation();
  const pathParts = location.pathname.split('/');
  const routeKey = pathParts[pathParts.length - 1] || 'default';
  
  const currentAgent = agentConfigs[routeKey] || agentConfigs.default;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  // Reset messages when agent changes
  useEffect(() => {
    setMessages([{ 
      role: 'agent', 
      content: `Hello, I'm ${currentAgent.name}, your ${currentAgent.role}. I am constantly monitoring ${currentAgent.desc}. How can I assist you with this dashboard?` 
    }]);
  }, [currentAgent.name]);

  const scrollToBottom = () => endRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'agent', 
        content: `I am referencing ${currentAgent.name}'s specific context within the Master Ledger to analyze this query.\n\nBased on SAP and Netsuite records for the DCS-7050X line, everything is operating within KPI thresholds.` 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <aside className="right-agent-panel glass-panel">
      <div className="agent-header flex-row gap-sm">
        <Sparkles size={20} className={`text-${currentAgent.color}`} />
        <div style={{display:'flex', flexDirection:'column'}}>
          <h2 className="heading-sm text-gradient m-0">{currentAgent.name}</h2>
          <span style={{fontSize: '0.75rem', color: 'var(--text-secondary)'}}>{currentAgent.role}</span>
        </div>
      </div>

      <div className="agent-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`agent-msg-wrapper ${msg.role}`}>
            <div className={`avatar-sm ${msg.role} ${currentAgent.color}`}>
              {msg.role === 'agent' ? <Bot size={14} /> : <User size={14} />}
            </div>
            <div className="msg-bubble">
              {msg.content.split('\n').map((line, idx) => <p key={idx}>{line}</p>)}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="agent-msg-wrapper agent typing">
            <div className={`avatar-sm agent ${currentAgent.color}`}><Bot size={14} /></div>
            <div className="msg-bubble">
              <span className="dot"></span><span className="dot"></span><span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form className="agent-input-container" onSubmit={handleSend}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask ${currentAgent.name}...`} 
        />
        <button type="submit" disabled={!input.trim()} className="btn-send-mini">
          <Send size={14} />
        </button>
      </form>
    </aside>
  );
};

export default RightAgentPanel;
