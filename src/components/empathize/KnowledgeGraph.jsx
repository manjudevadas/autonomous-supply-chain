import React from 'react';

const KnowledgeGraph = () => {
    return (
        <div className="glass-panel" style={{
            height: '300px',
            position: 'relative',
            overflow: 'hidden',
            padding: 'var(--spacing-md)'
        }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '16px', color: 'var(--color-text-secondary)' }}>User Connections</h3>

            {/* Simulated Graph Nodes */}
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {/* Nodes */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60px', height: '60px', borderRadius: '50%', background: 'var(--color-accent-primary)', boxShadow: '0 0 20px var(--color-accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2 }}>
                    <span style={{ fontSize: '24px' }}>👤</span>
                </div>

                <div style={{ position: 'absolute', top: '20%', left: '30%', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--color-accent-secondary)', zIndex: 2 }}></div>
                <div style={{ position: 'absolute', top: '70%', left: '20%', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--color-accent-tertiary)', zIndex: 2 }}></div>
                <div style={{ position: 'absolute', top: '40%', left: '80%', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--color-success)', zIndex: 2 }}></div>

                {/* Lines (SVG) */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
                    <path d="M 350 120 L 200 80" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <path d="M 350 120 L 150 180" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <path d="M 350 120 L 550 100" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                </svg>

                <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '10px', color: 'var(--color-text-muted)' }}>
                    * Interactive Graph Simulation
                </div>
            </div>
        </div>
    );
};

export default KnowledgeGraph;
