import React, { useState } from 'react';

const DataIngestionPanel = () => {
    const [connected, setConnected] = useState(false);
    const [serverUrl, setServerUrl] = useState('');

    const handleConnect = () => {
        if (!serverUrl) return;
        setConnected(true);
    };

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
            <h3 style={{ margin: '0 0 16px', fontSize: '16px' }}>Dynamic Data Ingestion</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                    <label style={{ display: 'block', fontSize: '12px', marginBottom: '4px', color: 'var(--color-text-secondary)' }}>Connect to Source / mCP Server</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <input
                            type="text"
                            placeholder="e.g., mcp://warehouse-db:5432"
                            value={serverUrl}
                            onChange={e => setServerUrl(e.target.value)}
                            style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid var(--color-border-glass)', background: 'rgba(0,0,0,0.3)', color: 'white' }}
                        />
                        <button
                            onClick={handleConnect}
                            style={{ padding: '8px 16px', background: connected ? 'var(--color-success)' : 'var(--color-accent-primary)', border: 'none', borderRadius: '8px', color: connected ? '#000' : '#fff', cursor: 'pointer', fontWeight: 600 }}>
                            {connected ? 'Connected' : 'Connect'}
                        </button>
                    </div>
                </div>

                {connected && (
                    <div style={{ padding: '12px', background: 'rgba(0,255,148,0.1)', borderRadius: '8px', border: '1px solid var(--color-success)' }}>
                        <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-success)', marginBottom: '8px' }}>✓ Data Stream Active</div>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Table: INVENTORY_MASTER (14,203 rows)</div>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Table: SHIPMENT_LOGS (5,100 rows)</div>

                        <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '11px' }}>Auto-Cleansing: <strong>Active</strong></span>
                            <button style={{ fontSize: '10px', background: 'transparent', border: '1px solid var(--color-border-glass)', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>View Schema</button>
                        </div>
                    </div>
                )}

                <div style={{ marginTop: '8px', borderTop: '1px solid var(--color-border-glass)', paddingTop: '12px' }}>
                    <h4 style={{ margin: '0 0 8px', fontSize: '12px' }}>Quick Mock Data</h4>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button style={{ padding: '4px 8px', fontSize: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>+ Retail Sales (Q4)</button>
                        <button style={{ padding: '4px 8px', fontSize: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>+ MFG Defects</button>
                        <button style={{ padding: '4px 8px', fontSize: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>+ Social Sentiment</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataIngestionPanel;
