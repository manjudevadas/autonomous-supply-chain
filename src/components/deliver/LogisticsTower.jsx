import React from 'react';

const LogisticsTower = () => {
    return (
        <div className="glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--color-border-glass)', display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>Global Logistics Control Tower</h3>
                <div style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
                    <div>Active Shipments: <strong>412</strong></div>
                    <div>Delayed: <strong style={{ color: 'var(--color-danger)' }}>3</strong></div>
                </div>
            </div>

            <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#050a15' }}>
                {/* Simplified World Map Placeholder with Dots */}
                <div style={{
                    width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.1)', fontSize: '24px'
                }}>
                    [3D Earth Visualization Placeholder]
                </div>

                {/* Simulated Shipment Dots */}
                <div style={{ position: 'absolute', top: '30%', left: '20%', width: '8px', height: '8px', background: 'var(--color-accent-primary)', borderRadius: '50%', boxShadow: '0 0 10px var(--color-accent-primary)' }}></div>
                <div style={{ position: 'absolute', top: '40%', left: '70%', width: '8px', height: '8px', background: 'var(--color-success)', borderRadius: '50%', boxShadow: '0 0 10px var(--color-success)' }}></div>
                <div style={{ position: 'absolute', top: '60%', left: '50%', width: '12px', height: '12px', background: 'var(--color-danger)', borderRadius: '50%', boxShadow: '0 0 15px var(--color-danger)' }}>
                    <div style={{ position: 'absolute', top: -20, left: 15, background: 'rgba(0,0,0,0.8)', padding: '4px', borderRadius: '4px', fontSize: '10px', whiteSpace: 'nowrap', border: '1px solid var(--color-danger)' }}>
                        ⚠️ Delay: Port Strike
                    </div>
                </div>

                {/* Connection Lines */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                    <path d="M 200 150 Q 400 50 600 250" stroke="rgba(255,255,255,0.1)" fill="none" />
                </svg>
            </div>
        </div>
    );
};

export default LogisticsTower;
