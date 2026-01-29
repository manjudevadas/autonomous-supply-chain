import React from 'react';

const SentimentAnalysis = () => {
    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)', height: '100%' }}>
            <h3 style={{ margin: '0 0 16px' }}>Customer Sentiment & Support</h3>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                {/* Simulated Gauge */}
                <div style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'conic-gradient(var(--color-success) 0% 70%, var(--color-warning) 70% 90%, var(--color-danger) 90% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#050511', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ fontSize: '32px', fontWeight: 700 }}>+42</div>
                        <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>NPS Score</div>
                    </div>
                </div>

                <div style={{ flex: 1 }}>
                    <h4 style={{ margin: '0 0 12px' }}>Topic Analysis</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                            <span>Delivery Speed</span>
                            <span style={{ color: 'var(--color-success)' }}>Positive (88%)</span>
                        </div>
                        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '88%', height: '100%', background: 'var(--color-success)', borderRadius: '2px' }}></div></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                            <span>Product Quality</span>
                            <span style={{ color: 'var(--color-warning)' }}>Neutral (65%)</span>
                        </div>
                        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '65%', height: '100%', background: 'var(--color-warning)', borderRadius: '2px' }}></div></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                            <span>packaging</span>
                            <span style={{ color: 'var(--color-danger)' }}>Negative (30%)</span>
                        </div>
                        <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}><div style={{ width: '30%', height: '100%', background: 'var(--color-danger)', borderRadius: '2px' }}></div></div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '24px' }}>
                <h4 style={{ margin: '0 0 12px' }}>Recent Tickets (Salesforce)</h4>
                <div style={{ fontSize: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '8px' }}>
                    <strong>#CAS-10292</strong>: "Package arrived damaged" - <span style={{ color: 'var(--color-danger)' }}>High Priority</span>
                </div>
                <div style={{ fontSize: '12px', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <strong>#CAS-10293</strong>: "Where is my order?" - <span style={{ color: 'var(--color-text-secondary)' }}>Normal</span>
                </div>
            </div>
        </div>
    );
};

export default SentimentAnalysis;
