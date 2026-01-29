import React from 'react';

const Header = ({ title }) => {
    return (
        <header style={{
            height: 'var(--header-height)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 var(--spacing-xl)',
            borderBottom: '1px solid var(--color-border-glass)'
        }}>
            {/* Breadcrumbs / Page Title */}
            <div>
                <h2 style={{ margin: 0, fontWeight: 500, fontSize: '20px' }}>{title}</h2>
            </div>

            {/* Right Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-lg)' }}>
                {/* Agent Status */}
                <div className="glass-panel" style={{
                    padding: '8px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    borderRadius: 'var(--radius-xl)'
                }}>
                    <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: 'var(--color-success)',
                        boxShadow: '0 0 10px var(--color-success)'
                    }} />
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>AGENT ACTIVE</span>
                </div>

                {/* User Profile Mock */}
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-bg-glass-hover)', border: '1px solid var(--color-border-glass)' }}></div>
            </div>
        </header>
    );
};

export default Header;
