import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const AppLayout = ({ children, activeTab, onTabChange }) => {
    // Map tab ID to Title
    const titles = {
        plan: 'Plan (Master Ledger)',
        source: 'Source & Procurement',
        make: 'Make / Production',
        deliver: 'Deliver / Logistics',
        return: 'Return & Reverse Logistics',
        support: 'Support & Sentiment'
    };

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', background: 'transparent' }}>
            <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <Header title={titles[activeTab] || 'Design Hub'} />

                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: 'var(--spacing-xl)',
                    position: 'relative'
                }}>
                    {children}
                </div>

                {/* Ambient Glow Effects */}
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    right: '10%',
                    width: '400px',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: -1
                }} />
            </main>
        </div>
    );
};

export default AppLayout;
