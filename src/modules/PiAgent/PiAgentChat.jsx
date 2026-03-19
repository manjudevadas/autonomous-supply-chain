import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import './PiAgentChat.css';

const MOCK_SCENARIOS = {
  "deals": {
    trigger: ["deals", "closing this month", "processed"],
    response: "I found 3 deals targeted to close this month lacking required documentation:\n\n1. **CloudNova Inc. (PO #8841)**: Missing Final Credit Approval.\n2. **TechEdge Corp (PO #9022)**: End Customer details incomplete.\n3. **GlobalNet (PO #9100)**: Awaiting E.O.L hardware substitution sign-off.\n\nWould you like me to ping the assigned AEs via Slack?"
  },
  "backlog": {
    trigger: ["backlog", "demand", "filled", "esd"],
    response: "Looking at the current backlog and production commits:\n\n- **Campus Gen-3 Switches (SKU: CAMP-G3-48)**: E.S.D is currently Q3 Week 2, constrained by component shortages (Optics).\n- **Datacenter Routers (SKU: DC-R-900)**: E.S.D is Q2 Week 4 (On Track).\n\nIf you need to expedite CAMP-G3-48, I can simulate an allocation shift from the EMEA reserve."
  },
  "default": {
    response: "I'm Pi.Agent. I can analyze Arista's Netsuite, SAP S4, and SFDC data to answer your questions regarding Sales, Margins, Inventory, or Backlogs. How can I assist you today?"
  }
};

const PiAgentChat = () => {
  const [messages, setMessages] = useState([
    { role: 'agent', content: MOCK_SCENARIOS.default.response }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Simulate Agent processing
    setTimeout(() => {
      let matchedResponse = MOCK_SCENARIOS.default.response;
      const lowerInput = userMsg.toLowerCase();
      
      if (MOCK_SCENARIOS.deals.trigger.some(t => lowerInput.includes(t))) {
        matchedResponse = MOCK_SCENARIOS.deals.response;
      } else if (MOCK_SCENARIOS.backlog.trigger.some(t => lowerInput.includes(t))) {
        matchedResponse = MOCK_SCENARIOS.backlog.response;
      } else {
        matchedResponse = `I've analyzed the Master Ledger for "${userMsg}". Current data shows margins are stable at 62%, but we have a slight risk in EMEA fulfillment. Would you like a detailed breakdown?`;
      }

      setMessages(prev => [...prev, { role: 'agent', content: matchedResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="pi-agent-chat">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient-alt flex-row gap-sm">
          <Sparkles size={28} /> Pi.Agent
        </h1>
        <p className="module-desc">Your intelligent assistant for Sales and Manufacturing. Ask questions to instantly aggregate data across Netsuite, SAP S4, and SFDC.</p>
      </div>

      <div className="chat-container glass-card slide-up">
        <div className="messages-area">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message-wrapper ${msg.role}`}>
              <div className="message-avatar">
                {msg.role === 'agent' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-bubble">
                {/* Simple text formatting for newlines */}
                {msg.content.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message-wrapper agent typing">
              <div className="message-avatar"><Bot size={20} /></div>
              <div className="message-bubble">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. For which deals closing this month do we NOT have what we need?" 
            className="chat-input"
          />
          <button type="submit" className="btn btn-primary btn-send" disabled={!input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default PiAgentChat;
