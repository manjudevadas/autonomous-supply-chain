import React from 'react';
import { Database, Workflow, Cloud } from 'lucide-react';

const PiUnify = () => {
  return (
    <div className="pi-unify">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient flex-row gap-sm">
          <Database size={28} /> Pi Unify: Master Ledger
        </h1>
        <p className="module-desc">The central nervous system. Pi Unify ingests data from Google Workspace, SFDC, Netsuite, and SAP into one single Master Ledger.</p>
      </div>

      <div className="glass-card slide-up p-lg" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <h3 className="heading-sm">Data Ingestion Pipelines</h3>
        
        <div className="pipeline-view flex-between" style={{ padding: '2rem', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)'}}>
          
          <div className="sources flex-col gap-md">
            <div className="badge badge-info"><Cloud size={14} /> Google Workspace (Gmail, Calendar)</div>
            <div className="badge badge-info"><Database size={14} /> SAP S4 (ERP)</div>
            <div className="badge badge-info"><Cloud size={14} /> Salesforce (CRM)</div>
            <div className="badge badge-info"><Database size={14} /> Netsuite (Financials)</div>
          </div>

          <div className="flow-arrow flex-center" style={{ flex: 1, padding: '0 2rem' }}>
            <div style={{ height: '2px', background: 'var(--accent-primary)', width: '100%', position: 'relative' }}>
              <Workflow size={24} style={{ position: 'absolute', top: '-11px', left: '50%', color: 'var(--accent-primary)', background: 'var(--bg-primary)'}} />
            </div>
          </div>

          <div className="destination flex-col flex-center p-lg" style={{ border: '2px solid var(--accent-primary)', borderRadius: 'var(--radius-lg)' }}>
            <Database size={48} className="text-gradient mb-sm" />
            <h2 className="text-primary" style={{textTransform:'uppercase', letterSpacing:'0.05em'}}>Master Ledger</h2>
            <span className="subtitle">Unified Data Foundation</span>
          </div>

        </div>
        <p className="subtitle">All 10 Top Questions and PI Council Agents query this exact centralized Ledger via Gemini Enterprise.</p>
      </div>
    </div>
  );
};

export default PiUnify;
