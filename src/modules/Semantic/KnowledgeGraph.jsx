import React from 'react';
import { Network, Database } from 'lucide-react';

const KnowledgeGraph = () => {
  return (
    <div className="semantic-layer">
      <div className="module-header fade-in">
        <h1 className="module-title text-gradient-alt flex-row gap-sm">
          <Network size={28} /> Pi.Semantic Digital Twin
        </h1>
        <p className="module-desc">A unified view of Arista's business entities. This digital twin represents the trusted logic layer powering Pi.Decision and Pi.Agent, combining SFDC Customers, S4 BOMs, and Netsuite Orders.</p>
      </div>

      <div className="glass-card flex-center slide-up" style={{ height: '500px', flexDirection: 'column', gap: '2rem' }}>
        <Network size={80} className="text-tertiary" />
        <div style={{ textAlign: 'center', maxWidth: '500px' }}>
          <h3 className="heading-sm mb-sm text-gradient">Knowledge Graph Visualization</h3>
          <p className="text-secondary">
            In a full deployment, this area displays an interactive force-directed graph modeling real-world entities (Products, Locations, Inventory, Orders) connected via business rules. 
          </p>
        </div>
        <div className="flex-row gap-md mt-md">
          <div className="badge badge-info"><Database size={14} /> SAP S4 Connected</div>
          <div className="badge badge-info"><Database size={14} /> Netsuite Connected</div>
          <div className="badge badge-info"><Database size={14} /> SFDC Connected</div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;
