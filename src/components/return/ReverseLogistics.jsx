import React from 'react';

const ReverseLogistics = () => {
    const returns = [
        { id: 'RMA-9001', customer: 'Best Buy', reason: 'Defect', status: 'In Transit' },
        { id: 'RMA-9002', customer: 'Direct', reason: 'Wrong Size', status: 'Received' },
        { id: 'RMA-9003', customer: 'Target', reason: 'Damage', status: 'Refurbishing' },
    ];

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
            <h3 style={{ margin: '0 0 16px' }}>Return & Refurbish Analytics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: 'rgba(255,0,85,0.1)', borderRadius: '8px', border: '1px solid var(--color-danger)' }}>
                    <div style={{ fontSize: '12px' }}>Return Rate</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-danger)' }}>3.4%</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px' }}>Processing Time</div>
                    <div style={{ fontSize: '20px', fontWeight: 700 }}>4.2 Days</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(0,255,148,0.1)', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px' }}>Recovered Value</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-success)' }}>$124k</div>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                    <thead>
                        <tr style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                            <th style={{ padding: '8px' }}>RMA #</th>
                            <th style={{ padding: '8px' }}>Customer</th>
                            <th style={{ padding: '8px' }}>Reason</th>
                            <th style={{ padding: '8px' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {returns.map(r => (
                            <tr key={r.id} style={{ borderTop: '1px solid var(--color-border-glass)' }}>
                                <td style={{ padding: '8px' }}>{r.id}</td>
                                <td style={{ padding: '8px' }}>{r.customer}</td>
                                <td style={{ padding: '8px' }}>{r.reason}</td>
                                <td style={{ padding: '8px' }}>{r.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReverseLogistics;
