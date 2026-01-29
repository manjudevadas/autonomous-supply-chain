import React from 'react';

const DocItem = ({ title, source, sentiment }) => (
    <div style={{ padding: '12px', borderBottom: '1px solid var(--color-border-glass)', display: 'flex', gap: '12px' }}>
        <div style={{ fontSize: '18px' }}>📄</div>
        <div style={{ flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 500 }}>{title}</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>Source: {source}</div>
        </div>
        <div style={{ fontSize: '18px', opacity: 0.8 }}>
            {sentiment === 'Positive' ? '🟢' : sentiment === 'Negative' ? '🔴' : '⚪'}
        </div>
    </div>
);

const UnstructuredDataFeed = () => {
    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-lg)', height: '100%' }}>
            <h3 style={{ margin: '0 0 16px' }}>Market Research & Insights</h3>

            <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
                <input type="text" placeholder="Search global news & reports..." style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid var(--color-border-glass)', background: 'rgba(0,0,0,0.3)', color: 'white' }} />
                <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', padding: '8px', borderRadius: '6px', color: 'white' }}>🔍</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <DocItem title="Global Supply Chain Times: Port Congestion Q3" source="Bloomberg" sentiment="Negative" />
                <DocItem title="Semiconductor Yield Analysis 2025" source="Gartner" sentiment="Neutral" />
                <DocItem title="Customer Sentiment Report: APAC Release" source="Google Reviews" sentiment="Positive" />
                <DocItem title="Supplier Code of Conduct: Updated" source="Internal Policy" sentiment="Neutral" />
            </div>
        </div>
    );
};

export default UnstructuredDataFeed;
