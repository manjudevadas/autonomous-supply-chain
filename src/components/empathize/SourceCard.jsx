import React from 'react';

const SourceCard = ({ type, title, date, status }) => {
    const getIcon = (t) => {
        switch (t) {
            case 'video': return '🎥';
            case 'doc': return '📄';
            case 'audio': return '🎙️';
            default: return '📁';
        }
    };

    return (
        <div className="glass-panel glass-panel-hover" style={{
            padding: 'var(--spacing-md)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-md)',
            cursor: 'pointer'
        }}>
            <div style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
            }}>
                {getIcon(type)}
            </div>
            <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 500 }}>{title}</h4>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{date}</div>
            </div>
            <div style={{
                padding: '4px 8px',
                borderRadius: '12px',
                fontSize: '10px',
                background: status === 'processed' ? 'rgba(0, 255, 148, 0.2)' : 'rgba(255, 184, 0, 0.2)',
                color: status === 'processed' ? 'var(--color-success)' : 'var(--color-warning)'
            }}>
                {status.toUpperCase()}
            </div>
        </div>
    );
};

export default SourceCard;
