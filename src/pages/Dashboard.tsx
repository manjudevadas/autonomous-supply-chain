import { Target, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card';
import AgentCard from '../components/AgentCard';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">S&OP Orchestration Center</h1>
          <p className="page-subtitle">Real-time supply chain visibility & autonomous decision intelligence</p>
        </div>
        <div className="header-actions">
          <Card className="roi-tracker" glow="primary">
            <div className="roi-header">
              <Target size={16} className="text-secondary" />
              <span>Target ROI</span>
            </div>
            <div className="roi-value">$10M</div>
            <div className="roi-progress">
              <div className="progress-bar" style={{ width: '35%' }}></div>
            </div>
            <div className="roi-status text-muted">On Track - 35% Achieved</div>
          </Card>
        </div>
      </header>

      <section className="kpi-grid">
        <Card className="kpi-card" interactive>
          <div className="kpi-icon-wrapper bg-success">
            <CheckCircle2 size={24} />
          </div>
          <div className="kpi-details">
            <span className="kpi-label">Forecast Accuracy</span>
            <span className="kpi-value">94.2%</span>
            <span className="kpi-trend positive"><TrendingUp size={14} /> +2.4%</span>
          </div>
        </Card>
        
        <Card className="kpi-card" interactive>
          <div className="kpi-icon-wrapper bg-warning">
            <AlertTriangle size={24} />
          </div>
          <div className="kpi-details">
            <span className="kpi-label">Stockout Risk (SKUs)</span>
            <span className="kpi-value text-warning">27</span>
            <span className="kpi-trend negative">Requires Action</span>
          </div>
        </Card>

        <Card className="kpi-card" interactive>
          <div className="kpi-icon-wrapper bg-primary">
            <TrendingUp size={24} />
          </div>
          <div className="kpi-details">
            <span className="kpi-label">Working Capital Freed</span>
            <span className="kpi-value">$3.5M</span>
            <span className="kpi-trend positive">YTD</span>
          </div>
        </Card>
      </section>

      <section className="agent-mesh-section">
        <div className="section-header">
          <h2 className="section-title">Active Platform Agents</h2>
          <span className="blinking-indicator">Live</span>
        </div>
        <div className="agent-grid">
          <AgentCard 
            type="pi" 
            name="Pi Agent" 
            role="Platform Orchestrator" 
            status="active" 
            activeTasks={12} 
          />
          <AgentCard 
            type="demand" 
            name="Ron" 
            role="Demand Forecasting" 
            status="processing" 
            activeTasks={4} 
          />
          <AgentCard 
            type="inventory" 
            name="Bob" 
            role="Manufacturing & Capacity" 
            status="active" 
            activeTasks={2} 
          />
          <AgentCard 
            type="finance" 
            name="Alex" 
            role="Financial & Capital Mgmt" 
            status="idle" 
          />
        </div>
      </section>
      
      {/* Placeholder for future charting component */}
      <section className="dashboard-charts">
         <Card className="chart-container">
            <div className="chart-placeholder">
              <div className="placeholder-text">Demand vs Supply Simulation (14 Day Horizon)</div>
               {/* Very simple CSS representation of a chart to avoid empty spaces */}
               <div className="mock-chart">
                 <div className="mock-bar" style={{height: '60%'}}></div>
                 <div className="mock-bar" style={{height: '80%'}}></div>
                 <div className="mock-bar highlight" style={{height: '40%'}}></div>
                 <div className="mock-bar" style={{height: '90%'}}></div>
                 <div className="mock-bar" style={{height: '75%'}}></div>
               </div>
            </div>
         </Card>
      </section>
    </div>
  );
};

export default Dashboard;
