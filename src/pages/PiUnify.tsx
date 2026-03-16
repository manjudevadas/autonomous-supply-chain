import { Database, Server, Link, Activity, ShieldCheck, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import './PiUnify.css';

const PiUnify = () => {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">Pi Unify</h1>
          <p className="page-subtitle">Data foundation & pipeline orchestration for Alfagres S&OP</p>
        </div>
      </header>

      <div className="unify-overview">
        <Card className="overview-card" glow="secondary">
          <div className="overview-header">
            <h3>Pipeline Health</h3>
            <div className="health-score">
              <span className="score">98.5%</span>
              <span className="score-label">Excellent</span>
            </div>
          </div>
          <div className="health-metrics">
            <div className="metric">
              <span className="metric-label">Data Quality Score</span>
              <div className="metric-bar-container"><div className="metric-bar" style={{width: '95%'}}></div></div>
            </div>
            <div className="metric">
              <span className="metric-label">Ingestion Latency</span>
              <span className="metric-value">12ms</span>
            </div>
            <div className="metric">
              <span className="metric-label">Active Connectors</span>
              <span className="metric-value">8 / 8</span>
            </div>
          </div>
        </Card>
      </div>

      <section className="pipeline-visualizer">
        <h2 className="section-title">Integration Flow</h2>
        
        <div className="pipeline-track">
          {/* External Sources */}
          <div className="pipeline-stage sources align-left">
            <div className="stage-title">Sources</div>
            <Card className="source-node active" interactive>
              <Database className="node-icon" />
              <div className="node-info">
                <h4>SAP ERP ECC</h4>
                <span>Inventory, Sales</span>
                <div className="node-status"><ShieldCheck size={14}/> Syncing</div>
              </div>
            </Card>
            
            <Card className="source-node active mt-4" interactive>
              <Server className="node-icon text-muted" />
              <div className="node-info">
                <h4>Legado Data Lake</h4>
                <span>Historical</span>
                <div className="node-status"><ShieldCheck size={14}/> Syncing</div>
              </div>
            </Card>
          </div>

          <div className="pipeline-connector">
            <div className="connector-line animated"></div>
            <Link className="connector-icon" />
          </div>

          {/* Master Ledger */}
          <div className="pipeline-stage master-ledger align-center">
            <div className="stage-title">Foundation</div>
            <Card className="ledger-node" glow="primary">
              <div className="ledger-ring">
                <Database size={32} className="text-primary" />
              </div>
              <h3>Master Ledger</h3>
              <p>Google Cortex Framework</p>
              <div className="pulse-indicator">
                <Activity size={16} /> Processing Events
              </div>
            </Card>
          </div>

          <div className="pipeline-connector">
            <div className="connector-line animated"></div>
          </div>

          {/* Destinations */}
          <div className="pipeline-stage destinations align-right">
             <div className="stage-title">Consumption</div>
             <Card className="dest-node" interactive glow="secondary">
                <div className="dest-icon-wrap"><Database size={20} /></div>
                <h4>Semantic Layer</h4>
                <span>Business Context</span>
             </Card>
             <Card className="dest-node mt-4" interactive glow="accent">
                <div className="dest-icon-wrap"><AlertCircle size={20} /></div>
                <h4>Pi Shield</h4>
                <span>Resilience Monitoring</span>
             </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PiUnify;
