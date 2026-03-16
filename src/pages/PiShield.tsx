import { useState } from 'react';
import { ShieldAlert, ServerCrash, Clock, Activity, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card';
import './PiShield.css';

const PiShield = () => {
  const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'completed'>('idle');
  const [selectedDuration, setSelectedDuration] = useState('10m');

  const runSimulation = () => {
    setSimulationState('running');
    setTimeout(() => {
      setSimulationState('completed');
    }, 2000);
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">Pi Shield</h1>
          <p className="page-subtitle">Pipeline resilience & disruption simulation</p>
        </div>
      </header>

      <section className="shield-overview">
        <Card className="shield-status-card" glow="primary">
          <div className="shield-header">
            <ShieldAlert size={32} className="text-primary-light" />
            <div className="status-info">
              <h3>System Resilience Score</h3>
              <p>Based on Chaos Engineering tests</p>
            </div>
            <div className="score-display">92/100</div>
          </div>
        </Card>
      </section>

      <section className="simulation-section">
        <h2 className="section-title">Disaster Recovery Simulation (DRP)</h2>
        
        <div className="simulation-grid">
          <Card className="sim-config-card">
            <h3>Configure Scenario</h3>
            <p className="text-muted mb-4">Simulate an SAP or Data Lake outage to evaluate autonomous fallback capabilities.</p>
            
            <div className="sim-options">
              <div className="sim-option-group">
                <label>System to Fail</label>
                <select className="glass-select">
                  <option>SAP ERP ECC (Primary)</option>
                  <option>Legacy Data Lake</option>
                  <option>Logistics API</option>
                </select>
              </div>

              <div className="sim-option-group">
                <label>Outage Duration</label>
                <div className="duration-toggles">
                  <button 
                    className={`duration-btn ${selectedDuration === '10m' ? 'active' : ''}`}
                    onClick={() => setSelectedDuration('10m')}
                  >
                    10 Mins
                  </button>
                  <button 
                    className={`duration-btn ${selectedDuration === '2h' ? 'active' : ''}`}
                    onClick={() => setSelectedDuration('2h')}
                  >
                    2 Hours
                  </button>
                  <button 
                    className={`duration-btn ${selectedDuration === '1w' ? 'active' : ''}`}
                    onClick={() => setSelectedDuration('1w')}
                  >
                    1 Week
                  </button>
                </div>
              </div>
            </div>

            <button 
              className={`btn-run-sim ${simulationState === 'running' ? 'processing' : ''}`}
              onClick={runSimulation}
              disabled={simulationState === 'running'}
            >
              {simulationState === 'running' ? (
                <><Activity className="spin" size={18} /> Simulating Chaos...</>
              ) : (
                <><ServerCrash size={18} /> Execute Simulation</>
              )}
            </button>
          </Card>

          <Card className="sim-results-card">
            <h3>Simulation Results</h3>
            
            {simulationState === 'idle' && (
              <div className="empty-state">
                <Clock size={48} className="text-muted" />
                <p>Run a simulation to view impact analysis.</p>
              </div>
            )}

            {simulationState === 'running' && (
              <div className="running-state">
                <div className="pulse-ring"></div>
                <p>Analyzing supply chain impact...</p>
              </div>
            )}

            {simulationState === 'completed' && (
              <div className="completed-state animate-fade-in">
                <div className="result-banner warning">
                   <AlertTriangle size={20} />
                   <span>Temporary Data Staleness Detected</span>
                </div>
                
                <div className="impact-metrics">
                   <div className="impact-row">
                     <span>Demand Forecasting</span>
                     <span className="impact-status ok"><CheckCircle2 size={16}/> Agents using cached signals. 0% impact.</span>
                   </div>
                   <div className="impact-row">
                     <span>Inventory Reallocation</span>
                     <span className="impact-status warn">Operating on data delayed by {selectedDuration}. Proceed with caution for high-velocity SKUs.</span>
                   </div>
                   <div className="impact-row">
                     <span>Order Fulfillment</span>
                     <span className="impact-status ok"><CheckCircle2 size={16}/> Local DCs unaffected.</span>
                   </div>
                </div>

                <div className="agent-mitigation">
                  <h4>Pi Agent Mitigation Protocol Activated</h4>
                  <p>Switched to heuristic planning model. Planners notified to manually verify critical alerts before execution.</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>
    </div>
  );
};

// Simple helper icon
const AlertTriangle = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
    <path d="M12 9v4"></path>
    <path d="M12 17h.01"></path>
  </svg>
)

export default PiShield;
