import React from 'react';
import WireframeTool from '../components/prototype/WireframeTool';
import DataIngestionPanel from '../components/prototype/DataIngestionPanel';

const Prototype = () => {
    return (
        <div style={{ display: 'flex', gap: 'var(--spacing-lg)', height: '100%' }}>
            {/* Main Canvas */}
            <div style={{ flex: 3 }}>
                <WireframeTool />
            </div>

            {/* Configuration Sidebar */}
            <div style={{ flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                <DataIngestionPanel />

                {/* Placeholder for additional settings */}
                <div className="glass-panel" style={{ padding: 'var(--spacing-md)', flex: 1 }}>
                    <h3 style={{ margin: '0 0 16px', fontSize: '16px' }}>Component Styles</h3>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                        Select an element on the canvas to edit styles.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Prototype;
