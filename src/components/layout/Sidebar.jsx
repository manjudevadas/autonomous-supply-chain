import React, { useState } from 'react';

const MENU_ITEMS = [
    { id: 'plan', label: '1. Plan', icon: '📋' },
    { id: 'source', label: '2. Source', icon: '📦' },
    { id: 'make', label: '3. Make', icon: '🏭' },
    { id: 'deliver', label: '4. Deliver', icon: '🚚' },
    { id: 'return', label: '5. Return', icon: '🔄' },
    { id: 'support', label: '6. Support', icon: '🎧' },
];

const Sidebar = ({ activeTab, onTabChange }) => {
    return (
        <aside style={{
            width: 'var(--sidebar-width)',
            height: '100%',
            padding: 'var(--spacing-md)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-lg)',
            borderRight: '1px solid var(--color-border-glass)',
            background: 'rgba(5, 5, 17, 0.6)'
        }}>
            {/* Brand */}
            <div style={{ padding: '0 var(--spacing-xs)' }}>
                <h1 style={{
                    margin: 0,
                    fontSize: '24px',
                    background: 'linear-gradient(to right, #fff, #aaa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.5px'
                }}>
                    Pi <span style={{ color: 'var(--color-accent-primary)', WebkitTextFillColor: 'initial' }}>Unify</span>
                </h1>
                <p style={{
                    margin: '4px 0 0',
                    fontSize: '12px',
                    color: 'var(--color-text-secondary)'
                }}>
                    Master Ledger
                </p>
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                {MENU_ITEMS.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-md)',
                                padding: 'var(--spacing-md)',
                                border: 'none',
                                background: isActive ? 'var(--color-bg-glass-hover)' : 'transparent',
                                color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                textAlign: 'left',
                                fontSize: '14px',
                                fontWeight: isActive ? 500 : 400,
                                transition: 'all 0.2s ease',
                                borderLeft: isActive ? '3px solid var(--color-accent-primary)' : '3px solid transparent'
                            }}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            {/* Project Meta */}
            <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '4px' }}>Active Workspace</div>
                <div style={{ fontWeight: 600 }}>SCOR Command Center</div>
            </div>
        </aside>
    );
};

export default Sidebar;
