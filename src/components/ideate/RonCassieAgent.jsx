import React, { useState, useEffect } from 'react';

const RonCassieAgent = () => {
    const [messages, setMessages] = useState([
        { sender: 'agent', text: 'Hello, I am Ron Cassie. I can simulate the impact of these ideas on your Master Ledger. Which idea should I test?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = { sender: 'user', text: input };
        setMessages([...messages, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate response
        setTimeout(() => {
            const agentMsg = { sender: 'agent', text: `Analyzing impact of "${userMsg.text}"... Projected ROI is 15% with a risk score of Low. Inventory velocity would increase by 2.4x.` };
            setMessages(prev => [...prev, agentMsg]);
            setIsTyping(false);
        }, 2000);
    };

    return (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            {/* Header */}
            <div style={{
                padding: '16px',
                borderBottom: '1px solid var(--color-border-glass)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'rgba(0,0,0,0.2)'
            }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-accent-primary)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="https://ui-avatars.com/api/?name=Ron+Cassie&background=00F0FF&color=000" alt="RC" style={{ width: '100%', height: '100%' }} />
                </div>
                <div>
                    <h4 style={{ margin: 0 }}>Ron Cassie</h4>
                    <div style={{ fontSize: '10px', color: 'var(--color-success)' }}>● Online | Master Ledger Access: Granted</div>
                </div>
            </div>

            {/* Chat Area */}
            <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {messages.map((msg, idx) => (
                    <div key={idx} style={{
                        alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '80%',
                        padding: '12px 16px',
                        borderRadius: '16px',
                        background: msg.sender === 'user' ? 'var(--color-accent-primary)' : 'rgba(255,255,255,0.1)',
                        color: msg.sender === 'user' ? '#000' : '#fff',
                        borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px',
                        borderBottomLeftRadius: msg.sender === 'agent' ? '4px' : '16px',
                        fontSize: '13px',
                        lineHeight: 1.4
                    }}>
                        {msg.text}
                    </div>
                ))}
                {isTyping && (
                    <div style={{ alignSelf: 'flex-start', padding: '12px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                        <span className="typing-dot">●</span> <span className="typing-dot">●</span> <span className="typing-dot">●</span>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div style={{ padding: '16px', borderTop: '1px solid var(--color-border-glass)' }}>
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '8px', borderRadius: '24px' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask Ron to simulate an idea..."
                        style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', padding: '8px', outline: 'none' }}
                    />
                    <button onClick={handleSend} style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--color-accent-primary)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ➤
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RonCassieAgent;
