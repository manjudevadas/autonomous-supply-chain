import React from 'react';
import { ShieldCheck, Lock, Users, Globe, ChevronDown } from 'lucide-react';

const PiShield = () => {
  return (
    <div className="pi-shield">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient flex-row gap-sm">
          <ShieldCheck size={28} /> Pi Shield: Governance & Security
        </h1>
        <p className="module-desc">Securing the boundaries between Private, Community, and Public data without exposing internal systems.</p>
      </div>

      <div className="grid grid-cols-3 slide-up" style={{ gap: '2rem' }}>
        
        {/* Private Data */}
        <div className="flex-col gap-md">
          <div className="glass-card p-lg border-l-danger">
            <div className="flex-row gap-sm mb-sm text-danger"><Lock size={20} /><h3 className="heading-sm m-0">Private Data</h3></div>
            <p className="subtitle" style={{fontSize: '0.8rem'}}>Highly confidential data governed by strict RBAC.</p>
          </div>
          <div className="flex-center text-secondary"><ChevronDown size={20} /></div>
          <div className="sub-blocks flex-col gap-sm">
            <div className="glass-panel p-sm flex-center">SAP ERP Data</div>
            <div className="glass-panel p-sm flex-center">SFDC CRM Data</div>
            <div className="glass-panel p-sm flex-center">Netsuite Financials</div>
          </div>
        </div>

        {/* Community Data */}
        <div className="flex-col gap-md">
          <div className="glass-card p-lg border-l-warning">
            <div className="flex-row gap-sm mb-sm text-warning"><Users size={20} /><h3 className="heading-sm m-0">Community Data</h3></div>
            <p className="subtitle" style={{fontSize: '0.8rem'}}>External pipelines carefully segregated from root data.</p>
          </div>
          <div className="flex-center text-secondary"><ChevronDown size={20} /></div>
          <div className="sub-blocks flex-col gap-sm">
            <div className="glass-panel p-sm flex-center">Supplier Network</div>
            <div className="glass-panel p-sm flex-center">Logistics Partners</div>
            <div className="glass-panel p-sm flex-center">Distributor Inventory</div>
          </div>
        </div>

        {/* Public Data */}
        <div className="flex-col gap-md">
          <div className="glass-card p-lg border-l-success">
            <div className="flex-row gap-sm mb-sm text-success"><Globe size={20} /><h3 className="heading-sm m-0">Public Data</h3></div>
            <p className="subtitle" style={{fontSize: '0.8rem'}}>Market conditions infused into the context window.</p>
          </div>
          <div className="flex-center text-secondary"><ChevronDown size={20} /></div>
          <div className="sub-blocks flex-col gap-sm">
            <div className="glass-panel p-sm flex-center">Competitor News Feeds</div>
            <div className="glass-panel p-sm flex-center">Weather / Climate Risk</div>
            <div className="glass-panel p-sm flex-center">Global Economic Data</div>
          </div>
        </div>

      </div>
      
      <div className="glass-card p-lg mt-lg slide-up text-center flex-col flex-center" style={{animationDelay: '0.2s', marginTop: '3rem'}}>
        <ShieldCheck size={48} className="text-success mb-md" />
        <h2 className="text-primary">Shield Protocol Enforced</h2>
        <p className="subtitle mt-sm max-w-lg">Dependencies across Private, Community, and Public data are abstracted via Gemini Enterprise. The PI Council can access all 3 domains seamlessly without copying or exposing PII/Confidential metrics.</p>
      </div>
    </div>
  );
};

export default PiShield;
