import React, { useState } from 'react';

const BrainstormCanvas = () => {
    const [ideas, setIdeas] = useState([
        { id: 1, text: 'Automated Drone Delivery', x: 20, y: 30, color: '#ff0055' },
        { id: 2, text: 'Predictive Stock Balancing', x: 200, y: 50, color: '#00f0ff' },
        { id: 3, text: 'Supplier Gamification', x: 100, y: 150, color: '#7000ff' },
    ]);

    const addIdea = () => {
        const newIdea = {
            id: Date.now(),
            text: 'New Innovative Idea',
            x: Math.random() * 300,
            y: Math.random() * 200,
            color: '#ffffff'
        };
        setIdeas([...ideas, newIdea]);
    };

    return (
        <div className="glass-panel" style={{
            height: '100%',
            position: 'relative',
            overflow: 'hidden',
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, transparent 70%)'
        }}>
            {/* Toolbar */}
            <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, display: 'flex', gap: '10px' }}>
                <button onClick={addIdea} style={{
                    padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--color-border-glass)',
                    background: 'rgba(0,0,0,0.4)', color: 'white', cursor: 'pointer'
                }}>+ Add Note</button>
                <button style={{
                    padding: '8px 16px', borderRadius: '8px', border: 'none',
                    background: 'var(--color-accent-secondary)', color: 'white', cursor: 'pointer'
                }}>🪄 Auto-Cluster (AI)</button>
            </div>

            {/* Canvas Area */}
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                {ideas.map((idea) => (
                    <div key={idea.id} style={{
                        position: 'absolute',
                        left: idea.x,
                        top: idea.y,
                        width: '150px',
                        padding: '12px',
                        background: 'rgba(30, 30, 40, 0.8)',
                        borderLeft: `4px solid ${idea.color}`,
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                        cursor: 'move',
                        backdropFilter: 'blur(5px)',
                        fontSize: '13px'
                    }}>
                        {idea.text}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BrainstormCanvas;
