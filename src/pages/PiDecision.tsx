import { useState } from 'react';
import { PackageSearch, TrendingUp, AlertTriangle, Play, ChevronRight, Calculator } from 'lucide-react';
import Card from '../components/Card';
import './PiDecision.css';

type PlannerView = 'demand' | 'inventory' | 'finance';

const PiDecision = () => {
  const [activeView, setActiveView] = useState<PlannerView>('inventory');

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">Pi Decision</h1>
          <p className="page-subtitle">Interactive workspace for planner orchestration</p>
        </div>
      </header>

      <div className="role-selector">
        <button 
          className={`role-tab ${activeView === 'demand' ? 'active' : ''}`}
          onClick={() => setActiveView('demand')}
        >
          <TrendingUp size={18} /> Demand Orchestration
        </button>
        <button 
          className={`role-tab ${activeView === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveView('inventory')}
        >
          <PackageSearch size={18} /> Inventory Manager
        </button>
        <button 
          className={`role-tab ${activeView === 'finance' ? 'active' : ''}`}
          onClick={() => setActiveView('finance')}
        >
          <Calculator size={18} /> Finance Orchestration
        </button>
      </div>

      <div className="workspace-content animate-fade-in" key={activeView}>
        {activeView === 'inventory' && (
          <div className="inventory-view">
            <div className="view-grid">
              
              {/* Agent Alert */}
              <Card className="alert-card" glow="accent">
                <div className="alert-header">
                  <div className="alert-title">
                    <AlertTriangle className="text-warning" size={24} />
                    <h3>Critical Action Required</h3>
                  </div>
                  <span className="badge-warning">Priority 1</span>
                </div>
                <div className="alert-body">
                  <p><strong>SKU A4-X12 (Premium Tiles)</strong> is at risk of stockout in Bogota Hub due to unexpected order volume spike.</p>
                  <div className="agent-recommendation">
                    <div className="rec-icon">
                      <img src="https://ui-avatars.com/api/?name=Pi&background=0047AB&color=fff" alt="Pi" />
                    </div>
                    <div className="rec-text">
                      <span className="rec-label">Pi Agent Proposes:</span>
                      <p className="rec-action">Move 2,000 units from Colombia DC immediately to prevent $45k revenue loss.</p>
                    </div>
                  </div>
                </div>
                <div className="alert-actions">
                  <button className="btn-primary">Approve & Execute</button>
                  <button className="btn-secondary">Modify Plan</button>
                </div>
              </Card>

              {/* Simulation Tool */}
              <Card className="simulator-card" glow="secondary">
                <div className="card-header">
                  <h3>Capacity Simulator (14-Day Horizon)</h3>
                </div>
                <div className="simulator-body">
                  <div className="input-group">
                    <label>Test New Demand Volume (Units)</label>
                    <div className="sim-input-row">
                      <input type="number" defaultValue={5000} className="glass-input" />
                      <button className="btn-simulate">
                        <Play size={16} fill="currentColor" /> Run
                      </button>
                    </div>
                  </div>
                  
                  <div className="simulation-result success">
                    <div className="result-header">
                      <CheckCircleIcon size={20} className="text-success" />
                      <span>Simulation OK</span>
                    </div>
                    <p>Current production capacity can fulfill this demand within <strong>12 days</strong> without impacting existing SLA commitments.</p>
                  </div>
                </div>
              </Card>

            </div>
            
            {/* Purchase Proposals */}
            <Card className="purchasing-table-card mt-4">
               <h3>Automated Purchase Proposals</h3>
               <div className="table-responsive">
                 <table className="glass-table">
                   <thead>
                     <tr>
                       <th>SKU / Material</th>
                       <th>Current Stock</th>
                       <th>Lead Time</th>
                       <th>Proposed Qty</th>
                       <th>Action</th>
                     </tr>
                   </thead>
                   <tbody>
                     <tr>
                       <td>Raw Clay (T1)</td>
                       <td><span className="text-warning">2 Weeks</span></td>
                       <td>14 Days</td>
                       <td>150 Tons</td>
                       <td><button className="btn-text">Review <ChevronRight size={14} /></button></td>
                     </tr>
                     <tr>
                       <td>Packaging (Boxes)</td>
                       <td><span>5 Weeks</span></td>
                       <td>5 Days</td>
                       <td>10,000 Units</td>
                       <td><button className="btn-text">Review <ChevronRight size={14} /></button></td>
                     </tr>
                   </tbody>
                 </table>
               </div>
            </Card>
          </div>
        )}

        {/* Placeholders for other views that are not the primary focus of the RFP discussion but needed for completeness */}
        {activeView === 'demand' && (
          <div className="placeholder-view">
             <Card>
               <h3>Demand Orchestration Workspace</h3>
               <p className="text-muted">Modules for Forecast vs Actuals, Market Signal ingestion, and baseline tuning will appear here.</p>
             </Card>
          </div>
        )}

         {activeView === 'finance' && (
          <div className="placeholder-view">
             <Card>
               <h3>Finance Central</h3>
               <p className="text-muted">Interactive Financial Cube, Cost to Serve Analysis, and Working Capital optimization views.</p>
             </Card>
          </div>
        )}
      </div>
    </div>
  );
};

// Simple helper icon
const CheckCircleIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <path d="m9 11 3 3L22 4"></path>
  </svg>
)

export default PiDecision;
