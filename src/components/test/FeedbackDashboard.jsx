import React from 'react';

const MetricCard = ({ label, value, trend, color }) => (
    <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{label}</div>
        <div style={{ fontSize: '24px', fontWeight: 600, margin: '8px 0', color: color }}>{value}</div>
        <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{trend}</div>
    </div>
);

const FeedbackDashboard = () => {
    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '16px' }}>Self-Correcting Feedback Loop</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                <MetricCard label="User Satisfaction" value="88%" trend="↑ 4% vs last prototype" color="var(--color-success)" />
                <MetricCard label="Task Completion Time" value="4m 12s" trend="↓ 15s improvement" color="var(--color-accent-primary)" />
                <MetricCard label="Error Rate" value="1.2%" trend="No significant change" color="var(--color-warning)" />
            </div>

            <div style={{ flex: 1, position: 'relative' }}>
                <h4 style={{ margin: '0 0 12px', fontSize: '14px' }}>Heatmap Analysis (Simulated)</h4>
                <div style={{
                    width: '100%',
                    height: '200px',
                    borderRadius: '12px',
                    background: 'linear-gradient(45deg, rgba(5,5,17,0.8), rgba(20,20,50,0.8))',
                    border: '1px solid var(--color-border-glass)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <div style={{ position: 'absolute', top: 30, left: 50, width: 80, height: 80, background: 'radial-gradient(circle, rgba(255,0,85,0.6) 0%, transparent 70%)' }}></div>
                    <div style={{ position: 'absolute', bottom: 40, right: 80, width: 120, height: 120, background: 'radial-gradient(circle, rgba(0,240,255,0.4) 0%, transparent 70%)' }}></div>
                    <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>
                        Heatmap overlay on current prototype UI
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeedbackDashboard;
