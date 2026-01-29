import React, { useState } from 'react';

const ViewNavigator = () => {
    const [activeView, setActiveView] = useState('excel');

    const views = [
        { id: 'excel', label: 'Excel View', icon: '📊' },
        { id: 'map', label: 'Map View', icon: '🗺️' },
        { id: 'network', label: 'Network View', icon: '🕸️' }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', height: '100%' }}>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', padding: '4px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', width: 'fit-content' }}>
                {views.map(view => (
                    <button
                        key={view.id}
                        onClick={() => setActiveView(view.id)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            border: 'none',
                            background: activeView === view.id ? 'var(--color-bg-glass-hover)' : 'transparent',
                            color: activeView === view.id ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <span>{view.icon}</span>
                        {view.label}
                    </button>
                ))}
            </div>

            <div className="glass-panel" style={{ flex: 1, padding: 'var(--spacing-lg)', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {activeView === 'excel' && (
                    <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                            <thead>
                                <tr style={{ background: 'rgba(255,255,255,0.1)', textAlign: 'left' }}>
                                    <th style={{ padding: '8px' }}>ID</th>
                                    <th style={{ padding: '8px' }}>User Segment</th>
                                    <th style={{ padding: '8px' }}>Pain Point</th>
                                    <th style={{ padding: '8px' }}>Frequency</th>
                                    <th style={{ padding: '8px' }}>Impact Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '8px' }}>001</td>
                                    <td style={{ padding: '8px' }}>Logistics Coord</td>
                                    <td style={{ padding: '8px' }}>Stockouts</td>
                                    <td style={{ padding: '8px' }}>Daily</td>
                                    <td style={{ padding: '8px', color: 'var(--color-danger)' }}>Critical</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '8px' }}>002</td>
                                    <td style={{ padding: '8px' }}>Planner</td>
                                    <td style={{ padding: '8px' }}>Data Latency</td>
                                    <td style={{ padding: '8px' }}>Weekly</td>
                                    <td style={{ padding: '8px', color: 'var(--color-warning)' }}>High</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}

                {activeView === 'map' && (
                    <div style={{ width: '100%', height: '100%', background: 'rgba(0, 50, 60, 0.3)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
                        <div>Geospatial Visualization</div>
                        <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '8px' }}>(Simulated Google Maps Integration)</div>
                    </div>
                )}

                {activeView === 'network' && (
                    <div style={{ width: '100%', height: '100%', background: 'rgba(50, 0, 60, 0.3)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🕸️</div>
                        <div>Entity Relationship Network</div>
                        <div style={{ fontSize: '10px', color: 'var(--color-text-muted)', marginTop: '8px' }}>(Simulated LinkedIn-style Graph)</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewNavigator;
