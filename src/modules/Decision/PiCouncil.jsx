import React, { useState } from 'react';
import { Bot, FastForward, CheckCircle2 } from 'lucide-react';

const agentData = [
  { id: 'ron', name: 'Ron', role: 'Demand Agent', color: 'blue', desc: 'Predicts demand surges based on SFDC pipeline and market signals.', status: 'Analyzing SFDC Pipeline' },
  { id: 'cassie', name: 'Cassie', role: 'Inventory Agent', color: 'green', desc: 'Monitors SAP S4 to maintain optimal stock levels and prevent shortages.', status: 'Checking EMEA Reserves' },
  { id: 'alex', name: 'Alex', role: 'Finance Agent', color: 'purple', desc: 'Ensures margin targets and profitability rules are met via Netsuite.', status: 'Recalculating Margin Spreads' },
  { id: 'sam', name: 'Sam', role: 'Sourcing Agent', color: 'orange', desc: 'Interacts with community supplier data to secure component lead times.', status: 'Pinging Optics Suppliers' }
];

const PiCouncil = () => {
  const [activeScenario, setActiveScenario] = useState(false);
  const [stage, setStage] = useState(0);

  const runSimulation = () => {
    setActiveScenario(true);
    setStage(1);
    const intervals = [
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 3000),
      setTimeout(() => setStage(4), 4500),
      setTimeout(() => setStage(5), 6000),
    ];
    return () => intervals.forEach(clearTimeout);
  };

  return (
    <div className="glass-card p-lg council-card">
      <div className="flex-between mb-md">
        <h3 className="heading-sm">PI Agent Council</h3>
        {!activeScenario ? (
          <button className="btn btn-primary btn-sm" onClick={runSimulation}>
            <FastForward size={14} /> Simulate Collaboration
          </button>
        ) : (
          <span className="badge badge-success"><span className="dot pulse"></span>Resolving Constraint</span>
        )}
      </div>

      <div className="council-grid">
        {agentData.map((agent, index) => {
          const isActive = activeScenario && stage >= index + 1;
          const isDone = activeScenario && stage > index + 1;
          
          return (
            <div key={agent.id} className={`agent-node ${agent.color} ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
              <div className="agent-avatar flex-center">
                {isDone ? <CheckCircle2 size={24} /> : <Bot size={24} />}
              </div>
              <div className="agent-info">
                <h4>{agent.name} <span style={{opacity: 0.6, fontSize: '0.75rem'}}>({agent.role})</span></h4>
                <p className="agent-status">
                  {isDone ? `Verified: ${agent.role} Checks Passed` : (isActive ? agent.status : 'Idle / Listening')}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {activeScenario && stage === 5 && (
        <div className="council-resolution fade-in mt-md">
          <div className="badge badge-info mb-sm">Resolution Reached</div>
          <p className="text-secondary text-sm">
            <strong>PI Council Consensus:</strong> Ron identified a $2M demand spike in Q3. Cassie noted an S4 inventory shortage but Sam secured 14-day lead times from suppliers. Alex confirmed the expedited freight maintains a 62% margin. <strong>Decision: Approve Deal & Expedite Sourcing.</strong>
          </p>
        </div>
      )}
    </div>
  );
};

export default PiCouncil;
