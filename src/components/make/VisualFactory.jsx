import React from 'react';

const VisualFactory = () => {
    // Simulated Factory Layout
    const zones = [
        { id: 'SMT-L1', label: 'SMT Line 1', status: 'Running', efficiency: 94, x: 20, y: 20, w: 200, h: 80 },
        { id: 'SMT-L2', label: 'SMT Line 2', status: 'Maintenance', efficiency: 0, x: 20, y: 120, w: 200, h: 80 },
        { id: 'ASSY-A', label: 'Assembly Alpha', status: 'Running', efficiency: 88, x: 250, y: 20, w: 150, h: 180 },
        { id: 'PACK-1', label: 'Packaging', status: 'Warning', efficiency: 72, x: 450, y: 20, w: 100, h: 180 },
    ];

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)', height: '100%' }}>
            <h3 style={{ margin: '0 0 16px' }}>Visual Factory Twin</h3>
            <div style={{
                position: 'relative',
                width: '100%',
                height: '400px',
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '12px',
                border: '1px solid var(--color-border-glass)'
            }}>
                {zones.map(z => (
                    <div key={z.id} style={{
                        position: 'absolute',
                        left: z.x, top: z.y, width: z.w, height: z.h,
                        background: z.status === 'Running' ? 'rgba(0,255,148,0.1)' : z.status === 'Maintenance' ? 'rgba(255,184,0,0.1)' : 'rgba(255,0,85,0.1)',
                        border: `1px solid ${z.status === 'Running' ? 'var(--color-success)' : z.status === 'Maintenance' ? 'var(--color-warning)' : 'var(--color-danger)'}`,
                        borderRadius: '8px',
                        padding: '8px',
                        color: 'white'
                    }}>
                        <div style={{ fontWeight: 600, fontSize: '13px' }}>{z.label}</div>
                        <div style={{ fontSize: '11px', marginTop: '4px' }}>Status: {z.status}</div>
                        <div style={{ fontSize: '20px', fontWeight: 700, marginTop: '8px' }}>{z.efficiency}%</div>
                    </div>
                ))}

                {/* AGV Path Simulation */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                    <path d="M 120 100 L 120 250 L 300 250" stroke="rgba(0,240,255,0.3)" strokeWidth="2" strokeDasharray="5,5" />
                    <circle cx="120" cy="250" r="4" fill="var(--color-accent-primary)">
                        <animate attributeName="cx" values="120;300;120" dur="4s" repeatCount="indefinite" />
                    </circle>
                </svg>
            </div>
        </div>
    );
};

export default VisualFactory;
