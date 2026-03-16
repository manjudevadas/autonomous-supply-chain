import { Network, Database, Target, TrendingUp, Cpu } from 'lucide-react';
import Card from '../components/Card';
import './PiSemantic.css';

const PiSemantic = () => {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">Pi Semantic</h1>
          <p className="page-subtitle">Translating raw data into business context</p>
        </div>
      </header>

      <section className="semantic-grid">
        <div className="semantic-main-view">
          <Card className="semantic-graph-card">
            <div className="card-header">
              <h3>Knowledge Graph (Master Ledger)</h3>
              <span className="badge-primary">Live Context</span>
            </div>
            
            <div className="graph-visualization">
              {/* Nodes Representation */}
              <div className="graph-node central">
                <Network size={32} />
                <span>Alfagres Enterprise</span>
              </div>

              {/* Connected Dots */}
              <div className="graph-node satellite pos-1">
                <Database size={20} className="text-muted" />
                <span>SAP X (Inventory)</span>
              </div>
              <div className="graph-edge edge-1"></div>

              <div className="graph-node satellite pos-2">
                <Target size={20} className="text-secondary" />
                <span>Colombia DC</span>
              </div>
              <div className="graph-edge edge-2"></div>

              <div className="graph-node satellite pos-3">
                <TrendingUp size={20} className="text-success" />
                <span>Forecasted Sales (Y)</span>
              </div>
              <div className="graph-edge edge-3"></div>

              <div className="graph-node satellite pos-4">
                <Cpu size={20} className="text-warning" />
                <span>Production Assets</span>
              </div>
              <div className="graph-edge edge-4"></div>
            </div>
          </Card>
        </div>

        <div className="semantic-sidebar">
          <Card className="context-card" glow="secondary">
            <h3>Active Semantic Mappings</h3>
            <ul className="mapping-list">
              <li>
                <div className="mapping-item">
                  <span className="source-field">Table: MARA/MBEW</span>
                  <span className="arrow">→</span>
                  <span className="business-term">Working Capital</span>
                </div>
              </li>
              <li>
                <div className="mapping-item">
                  <span className="source-field">Sales History (2 yrs)</span>
                  <span className="arrow">→</span>
                  <span className="business-term">Demand Baseline</span>
                </div>
              </li>
              <li>
                <div className="mapping-item">
                  <span className="source-field">Colombia Geo-Data</span>
                  <span className="arrow">→</span>
                  <span className="business-term">Logistics Constraints</span>
                </div>
              </li>
            </ul>
          </Card>

          <Card className="metrics-card mt-4" glow="primary">
            <h3>Calculated Metrics</h3>
            <div className="metric-row">
              <span className="label">Total Revenue</span>
              <span className="value text-success">$42.5M</span>
            </div>
            <div className="metric-row">
              <span className="label">Gross Margin</span>
              <span className="value">28.4%</span>
            </div>
            <div className="metric-row">
              <span className="label">Immobilized Capital</span>
              <span className="value text-warning">$2.1M</span>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default PiSemantic;
