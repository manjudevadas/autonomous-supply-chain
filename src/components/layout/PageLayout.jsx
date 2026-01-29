import React from 'react';

const PageLayout = ({ title, children }) => {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
            {/* Page Header Area */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 600, color: 'var(--color-text-primary)' }}>{title}</h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="glass-panel hover-effect" style={{ padding: '8px 16px', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer', fontSize: '12px' }}>
                        📅 Last 24h
                    </button>
                    <button className="glass-panel hover-effect" style={{ padding: '8px 16px', border: 'none', color: 'var(--color-accent-primary)', cursor: 'pointer', fontSize: '12px' }}>
                        ⚡ Live Data
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, overflow: 'hidden' }}>
                {children}
            </div>
        </div>
    );
};

export default PageLayout;
