import React, { useState } from 'react';

const TestScripting = () => {
    const [plans, setPlans] = useState([]);

    const generatePlan = () => {
        setPlans([
            { id: 1, step: 'Verify Data Latency', action: 'Load dashboard with 1M rows', expected: '< 200ms load time', status: 'pass' },
            { id: 2, step: 'Check Agent Alert', action: 'Simulate stockout event', expected: 'Notification sent to User A', status: 'pending' },
            { id: 3, step: 'Validate Schema Change', action: 'Add new column "profit_margin"', expected: 'Auto-mapped correctly', status: 'pending' },
        ]);
    };

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-md)', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ margin: 0, fontSize: '16px' }}>Agent-Guided Test Plan</h3>
                <button
                    onClick={generatePlan}
                    style={{
                        padding: '8px 16px', borderRadius: '8px', border: 'none',
                        background: 'var(--color-accent-tertiary)', color: 'white', cursor: 'pointer', fontWeight: 600
                    }}>
                    ▶ Generate Scripts (AI)
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {plans.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)', border: '1px dashed var(--color-border-glass)', borderRadius: '12px' }}>
                        No active test plans. Ask the agent to generate one based on the prototype.
                    </div>
                ) : (
                    plans.map((plan) => (
                        <div key={plan.id} style={{
                            display: 'grid', gridTemplateColumns: '2fr 3fr 2fr 1fr', gap: '12px', alignItems: 'center',
                            padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '13px'
                        }}>
                            <div style={{ fontWeight: 600 }}>{plan.step}</div>
                            <div style={{ color: 'var(--color-text-secondary)' }}>{plan.action}</div>
                            <div style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}>Expect: {plan.expected}</div>
                            <div style={{
                                textAlign: 'center', padding: '4px', borderRadius: '4px',
                                background: plan.status === 'pass' ? 'rgba(0,255,148,0.2)' : 'rgba(255,255,255,0.1)',
                                color: plan.status === 'pass' ? 'var(--color-success)' : 'var(--color-text-muted)'
                            }}>
                                {plan.status.toUpperCase()}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default TestScripting;
