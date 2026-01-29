import React, { useState } from 'react';

const MasterLedgerView = () => {
    const [data] = useState([
        { id: 'ML-2024-001', source: 'SAP S/4HANA', type: 'Inventory', region: 'NA', status: 'Synced', value: '$4.2M' },
        { id: 'ML-2024-002', source: 'Oracle', type: 'Orders', region: 'EMEA', status: 'Synced', value: '€2.1M' },
        { id: 'ML-2024-003', source: 'Salesforce', type: 'Forecast', region: 'APAC', status: 'Pending', value: '$1.8M' },
        { id: 'ML-2024-004', source: 'SAP S/4HANA', type: 'Production', region: 'NA', status: 'Synced', value: '850k Units' },
        { id: 'ML-2024-005', source: 'Netsuite', type: 'Finance', region: 'LATAM', status: 'Synced', value: '$500k' },
    ]);

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-lg)', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                <h3 style={{ margin: 0 }}>Master Ledger: Structured Data Aggregation</h3>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ padding: '4px 8px', background: 'rgba(0,255,148,0.1)', color: 'var(--color-success)', borderRadius: '4px', fontSize: '11px' }}>
                        ● Live Sync Active
                    </span>
                </div>
            </div>

            <div style={{ flex: 1, overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border-glass)', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
                            <th style={{ padding: '12px' }}>Transaction ID</th>
                            <th style={{ padding: '12px' }}>Source System</th>
                            <th style={{ padding: '12px' }}>Data Type</th>
                            <th style={{ padding: '12px' }}>Region</th>
                            <th style={{ padding: '12px' }}>Value / Vol</th>
                            <th style={{ padding: '12px' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }} className="glass-panel-hover">
                                <td style={{ padding: '12px', fontFamily: 'var(--font-mono)' }}>{row.id}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{
                                        padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 600,
                                        background: row.source.includes('SAP') ? '#008FD333' : row.source.includes('Oracle') ? '#C7463433' : '#00A1E033',
                                        color: row.source.includes('SAP') ? '#66bfff' : row.source.includes('Oracle') ? '#ff8f8f' : '#66e0ff'
                                    }}>
                                        {row.source}
                                    </span>
                                </td>
                                <td style={{ padding: '12px' }}>{row.type}</td>
                                <td style={{ padding: '12px' }}>{row.region}</td>
                                <td style={{ padding: '12px', fontWeight: 600 }}>{row.value}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{ color: row.status === 'Synced' ? 'var(--color-success)' : 'var(--color-warning)' }}>
                                        {row.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MasterLedgerView;
