import React from 'react';

const WireframeTool = () => {
    const elements = ['Header', 'Chart', 'Table', 'Map', 'Card'];

    return (
        <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--color-border-glass)', display: 'flex', justifyContent: 'space-between' }}>
                <h4 style={{ margin: 0 }}>Rapid Low-Fi Prototyper</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                    {elements.map(el => (
                        <div key={el} style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px', cursor: 'grab' }}>
                            {el}
                        </div>
                    ))}
                </div>
            </div>

            {/* Canvas */}
            <div style={{
                flex: 1,
                background: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '20px 20px',
                backgroundColor: 'rgba(255,255,255,0.02)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Mocked Placed Elements */}
                <div style={{ position: 'absolute', top: 40, left: 40, width: '80%', height: '60px', border: '2px dashed #aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>Header Component</div>
                <div style={{ position: 'absolute', top: 120, left: 40, width: '200px', height: '150px', border: '2px dashed #aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>Chart Widget</div>
                <div style={{ position: 'absolute', top: 120, left: 260, width: '400px', height: '300px', border: '2px dashed #aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>Map Container</div>

                <div style={{ position: 'absolute', bottom: 20, right: 20, color: 'var(--color-text-muted)', fontSize: '12px' }}>
                    * Drag and Drop enabled simulation
                </div>
            </div>
        </div>
    );
};

export default WireframeTool;
