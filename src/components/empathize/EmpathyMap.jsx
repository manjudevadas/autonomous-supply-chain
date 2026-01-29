import React from 'react';

const EmpathySection = ({ title, items, color }) => (
    <div className="glass-panel" style={{
        padding: 'var(--spacing-md)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)',
        borderTop: `4px solid ${color}`
    }}>
        <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--color-text-secondary)' }}>{title}</h3>
        <div style={{ flex: 1, overflowY: 'auto' }}>
            {items.map((item, idx) => (
                <div key={idx} style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '8px',
                    borderRadius: '8px',
                    marginBottom: '8px',
                    fontSize: '13px'
                }}>
                    {item}
                </div>
            ))}
            <button style={{
                width: '100%',
                padding: '8px',
                border: '1px dashed var(--color-border-glass)',
                background: 'transparent',
                color: 'var(--color-text-muted)',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '12px'
            }}>
                + Add Insight
            </button>
        </div>
    </div>
);

const EmpathyMap = () => {
    const data = {
        says: ['"It takes too long to find data"', '"I trust my gut over the dashboard"'],
        thinks: ['Is this data even accurate?', 'Will this replace my job?'],
        does: ['Manually exports to Excel', 'Calls the warehouse manager directly'],
        feels: ['Frustrated by slow tools', 'Anxious about hitting targets']
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 'var(--spacing-md)',
            height: '400px'
        }}>
            <EmpathySection title="SAYS" items={data.says} color="#00F0FF" />
            <EmpathySection title="THINKS" items={data.thinks} color="#7000FF" />
            <EmpathySection title="DOES" items={data.does} color="#FF0055" />
            <EmpathySection title="FEELS" items={data.feels} color="#FFB800" />
        </div>
    );
};

export default EmpathyMap;
