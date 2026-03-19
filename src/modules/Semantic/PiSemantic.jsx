import React from 'react';
import { Network, FileText, Database, Server, Link2, Map } from 'lucide-react';

const PiSemantic = () => {
  return (
    <div className="pi-semantic">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient flex-row gap-sm">
          <Network size={28} /> PI Semantic, Digital Twin
        </h1>
        <p className="module-desc">Visualize the semantic relationships bridging entities across documents, CRM, ERP, and Financials. These relationship vectors empower the PI Agents.</p>
      </div>

      <div className="glass-card slide-up" style={{ height: '600px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', position: 'relative', zIndex: 10 }}>
          <h3 className="heading-sm">Entity Relationship Engine: Centralized Plan</h3>
        </div>
        
        {/* SVG Lines connecting everything to the center */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
          {/* Base stroke styling */}
          <g stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="4 4" fill="none" opacity="0.6">
            {/* Center = 50% 50% (roughly top: 45%, left: 45% + offsets for node center) */}
            {/* Target 1: Top-left */}
            <path d="M 500 280 L 250 150" />
            <circle cx="250" cy="150" r="4" fill="var(--accent-primary)" />
            
            {/* Target 2: Bottom-left */}
            <path d="M 500 280 L 250 450" />
            <circle cx="250" cy="450" r="4" fill="var(--accent-primary)" />
            
            {/* Target 3: Top-right */}
            <path d="M 500 280 L 750 150" />
            <circle cx="750" cy="150" r="4" fill="var(--accent-primary)" />
            
            {/* Target 4: Bottom-right */}
            <path d="M 500 280 L 750 450" />
            <circle cx="750" cy="450" r="4" fill="var(--accent-primary)" />

             {/* Inter-connectivity (periphery) */}
            <path d="M 250 150 L 250 450" strokeOpacity="0.2" />
            <path d="M 750 150 L 750 450" strokeOpacity="0.2" />
            <path d="M 250 150 L 750 150" strokeOpacity="0.2" />
          </g>
        </svg>

        <div className="flex-center" style={{ flex: 1, padding: '2rem', position: 'relative', zIndex: 5 }}>
          
          {/* Central Anchor */}
          <div className="node" style={{position: 'absolute', top: '40%', left: '42%', transform: 'translate(-50%, -50%)', textAlign: 'center'}}>
            <div className="btn-icon" style={{background: 'var(--gradient-pluto7)', color: 'white', border: 'none', width: '60px', height: '60px'}}><Map size={30} /></div>
            <span className="node-label" style={{display: 'block', marginTop: '0.5rem', fontWeight: 600}}>Forecast Plan<br/><span style={{fontSize: '0.7rem', opacity: 0.7}}>Central Vertex</span></span>
          </div>

          <div className="node" style={{position: 'absolute', top: '15%', left: '15%', textAlign: 'center'}}>
            <div className="btn-icon" style={{background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', width: '48px', height: '48px'}}><FileText size={24} /></div>
            <span className="node-label" style={{display: 'block', marginTop: '0.5rem'}}>Vendor Documents<br/><span style={{fontSize: '0.7rem', opacity: 0.7}}>Unstructured Contracts</span></span>
          </div>

          <div className="node" style={{position: 'absolute', top: '75%', left: '15%', textAlign: 'center'}}>
            <div className="btn-icon" style={{background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-success)', width: '48px', height: '48px'}}><Database size={24} /></div>
            <span className="node-label" style={{display: 'block', marginTop: '0.5rem'}}>SAP S4 ERP<br/><span style={{fontSize: '0.7rem', opacity: 0.7}}>Product BOMs</span></span>
          </div>

          <div className="node" style={{position: 'absolute', top: '15%', left: '72%', textAlign: 'center'}}>
            <div className="btn-icon" style={{background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent-warning)', width: '48px', height: '48px'}}><Server size={24} /></div>
            <span className="node-label" style={{display: 'block', marginTop: '0.5rem'}}>SFDC CRM<br/><span style={{fontSize: '0.7rem', opacity: 0.7}}>Customer Orders</span></span>
          </div>

          <div className="node" style={{position: 'absolute', top: '75%', left: '72%', textAlign: 'center'}}>
            <div className="btn-icon" style={{background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-secondary)', width: '48px', height: '48px'}}><Link2 size={24} /></div>
            <span className="node-label" style={{display: 'block', marginTop: '0.5rem'}}>Netsuite Engine<br/><span style={{fontSize: '0.7rem', opacity: 0.7}}>Delivery & Returns</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PiSemantic;
