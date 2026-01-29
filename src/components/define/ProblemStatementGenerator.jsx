import React, { useState } from 'react';

const ProblemStatementGenerator = () => {
    const [generated, setGenerated] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleGenerate = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setGenerated(true);
        }, 1500);
    };

    return (
        <div className="glass-panel" style={{ padding: 'var(--spacing-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <h3 style={{ margin: 0, fontSize: '18px' }}>Define Problem Statement</h3>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--color-text-secondary)' }}>
                Based on the empathize data, the agent can draft Point-of-View (POV) statements.
            </p>

            {!generated && !loading && (
                <div style={{ padding: '20px', border: '1px dashed var(--color-border-glass)', borderRadius: '12px', textAlign: 'center' }}>
                    <button
                        onClick={handleGenerate}
                        style={{
                            padding: '12px 24px',
                            borderRadius: '30px',
                            border: 'none',
                            background: 'linear-gradient(90deg, var(--color-accent-secondary) 0%, var(--color-accent-primary) 100%)',
                            color: 'white',
                            fontWeight: 600,
                            cursor: 'pointer',
                            boxShadow: '0 0 15px rgba(0, 240, 255, 0.3)'
                        }}>
                        ✨ Generate with Gemini Agent
                    </button>
                </div>
            )}

            {loading && (
                <div style={{ padding: '40px', textAlign: 'center', color: 'var(--color-accent-primary)' }}>
                    <span className="sc-loading">Agent is analyzing {5} data sources...</span>
                </div>
            )}

            {generated && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                        { user: 'Supply Chain Manager', need: 'real-time inventory visibility', insight: 'current reports are 24h old causing stockouts.' },
                        { user: 'Logistics Coordinator', need: 'automated re-routing', insight: 'manual intervention takes 4 hours per incident.' }
                    ].map((item, idx) => (
                        <div key={idx} className="glass-panel-hover" style={{
                            padding: '16px',
                            borderRadius: '12px',
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderLeft: '4px solid var(--color-accent-primary)'
                        }}>
                            <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                                <strong style={{ color: 'var(--color-accent-primary)' }}>{item.user}</strong> needs <strong style={{ color: 'var(--color-success)' }}>{item.need}</strong> because <em style={{ color: 'var(--color-text-secondary)' }}>{item.insight}</em>
                            </div>
                            <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                                <button style={{ padding: '4px 12px', borderRadius: '12px', border: '1px solid var(--color-border-glass)', background: 'transparent', color: 'white', fontSize: '10px', cursor: 'pointer' }}>Select</button>
                                <button style={{ padding: '4px 12px', borderRadius: '12px', border: '1px solid var(--color-border-glass)', background: 'transparent', color: 'white', fontSize: '10px', cursor: 'pointer' }}>Refine</button>
                            </div>
                        </div>
                    ))}
                    <button onClick={() => setGenerated(false)} style={{ marginTop: '8px', background: 'transparent', border: 'none', color: 'var(--color-text-muted)', fontSize: '12px', cursor: 'pointer', alignSelf: 'center' }}>Reset Generation</button>
                </div>
            )}
        </div>
    );
};

export default ProblemStatementGenerator;
