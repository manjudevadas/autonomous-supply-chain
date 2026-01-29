import React from 'react';
import SourceCard from '../components/empathize/SourceCard';
import EmpathyMap from '../components/empathize/EmpathyMap';
import KnowledgeGraph from '../components/empathize/KnowledgeGraph';

const Empathize = () => {
    const sources = [
        { type: 'video', title: 'User Interview: Supply Chain Mgr', date: '2h ago', status: 'processed' },
        { type: 'doc', title: 'Q3 Operations Report.pdf', date: '5h ago', status: 'processed' },
        { type: 'audio', title: 'Support Call Recording #1102', date: '1d ago', status: 'analyzing' },
        { type: 'doc', title: 'ERP Logs Export_v2.csv', date: '1d ago', status: 'processed' },
        { type: 'video', title: 'Focus Group Session B', date: '2d ago', status: 'processed' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)', height: '100%' }}>

            {/* Top Row: Sources & Graph */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)', minHeight: '300px' }}>

                {/* Sources Panel */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', padding: 'var(--spacing-md)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                        <h3 style={{ margin: 0, fontSize: '16px' }}>Data Sources</h3>
                        <button style={{
                            background: 'var(--color-accent-primary)',
                            color: '#000',
                            border: 'none',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}>+ Connect Source</button>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '4px' }}>
                        {sources.map((src, i) => (
                            <SourceCard key={i} {...src} />
                        ))}
                    </div>
                </div>

                {/* Knowledge Graph */}
                <KnowledgeGraph />
            </div>

            {/* Bottom Row: Empathy Map */}
            <div style={{ flex: 1, minHeight: '400px' }}>
                <h3 style={{ margin: '0 0 var(--spacing-md)', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: 'var(--color-accent-secondary)' }}>Generated Insights</span>
                    <span style={{ fontSize: '12px', opacity: 0.5, fontWeight: 400 }}>(Analysis by Pi Agent)</span>
                </h3>
                <EmpathyMap />
            </div>

        </div>
    );
};

export default Empathize;
