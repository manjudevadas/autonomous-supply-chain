import { Factory, Cog, CheckCircle2, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import Card from '../components/Card';
import './PiMake.css';

const PiMake = () => {
  return (
    <div className="page-container animate-fade-in make-view">
      <header className="page-header">
        <div>
          <h1 className="page-title text-gradient">Pi Make (Production)</h1>
          <p className="page-subtitle">Real-time manufacturing & capacity intelligence</p>
        </div>
        <div className="header-actions">
           <div className="header-metrics">
             <div className="prod-metric">
               <span className="label">Overall Equipment Effectiveness (OEE)</span>
               <span className="value">84.2%</span>
             </div>
             <div className="prod-metric">
               <span className="label">Current Cycle Time</span>
               <span className="value">4.2 Days</span>
             </div>
             <div className="prod-metric">
               <span className="label">Yield Rate (Glost)</span>
               <span className="value warning">91.5%</span>
             </div>
           </div>
        </div>
      </header>

      <Card className="production-flow-card" glow="secondary">
        <div className="production-header">
           <h3>Toilet Production Lifecycle (Real-Time Lead Time & Efficiency)</h3>
           <span className="badge-primary">Bob (Mfg Agent) Active</span>
        </div>

        <div className="flow-diagram">
          {/* Preparation Nodes */}
          <div className="flow-node node-glaze">
            <h4>Glaze Preparation</h4>
            <div className="node-stats">
              <span>Time: <em>4 hrs</em></span>
              <span>Inv: <em>2.1k L</em></span>
            </div>
          </div>
          
          <div className="flow-node node-slip">
            <h4>Slip Preparation</h4>
            <div className="node-stats">
              <span>Time: <em>6 hrs</em></span>
              <span>Inv: <em>4.5k L</em></span>
            </div>
          </div>
          
          <div className="flow-node node-mold">
            <h4>Mold Shop</h4>
            <div className="node-stats">
              <span>Time: <em>12 hrs</em></span>
              <span>Yield: <em>98%</em></span>
            </div>
          </div>

          {/* Lines connecting preps to Casting */}
          <div className="flow-connections">
             <div className="line line-slip-cast arrow-right"></div>
             <div className="line line-mold-cast"></div>
             <div className="line line-mold-cast-up"></div>
             <div className="line line-cast-dry arrow-right"></div>
             <div className="line line-dry-wi arrow-right"></div>
             <div className="line line-glaze-wi"></div>
             <div className="line line-glaze-wi-down"></div>
             <div className="line line-wi-kiln"></div>
             <div className="line line-kiln-glost arrow-right"></div>
          </div>

          {/* Core Manufacturing */}
          <div className="flow-node node-casting">
            <h4>Casting</h4>
            <div className="node-stats">
              <span>Cycle: <em>2 hrs</em></span>
              <span>WIP: <em>850 u</em></span>
            </div>
          </div>

          <div className="flow-node node-drying">
            <h4>Drying</h4>
            <div className="node-stats">
              <span>Lead Time: <em>24 hrs</em></span>
              <span>Energy: <em>Optimum</em></span>
            </div>
          </div>

          <div className="flow-node node-wi">
            <h4>W.I. (White Inspection)</h4>
            <div className="node-stats">
              <span>Pass Rate: <em>94%</em></span>
              <span>WIP: <em>600 u</em></span>
            </div>
          </div>

          <div className="flow-node node-kilns highlight">
            <h4>Kilns</h4>
            <div className="node-stats">
               <span>Cycle: <em>18 hrs</em></span>
               <span>Temp: <em>1210°C</em></span>
            </div>
          </div>

          <div className="flow-node node-glost alert">
            <h4>Glost Inspection</h4>
            <div className="node-stats">
               <span>Pass: <em className="text-warning">91.5%</em></span>
               <span>Target: <em>95%</em></span>
            </div>
          </div>
        </div>
      </Card>

      <div className="intelligence-insights">
         <Card className="insight-card" glow="accent">
            <h3><AlertTriangle size={18} className="text-warning" /> AI Production Anomalies</h3>
            <div className="insight-list">
               <div className="insight-item warning">
                  <Cog size={16} className="text-warning" />
                  <div>
                    <p><strong>Glost Inspection Yield Drop Detected</strong></p>
                    <p>Yield has dropped 3.5% below SLA bounds over the last 12 hours.</p>
                    <span><strong>Root Cause Analysis:</strong> Micro-fractures correlating with recent temperature fluctuation in Kiln B.</span>
                  </div>
               </div>
               <div className="insight-item">
                  <TrendingUp size={16} className="text-success" />
                  <div>
                    <p><strong>Casting Bottleneck Resolved</strong></p>
                    <p>Mold shop throughput increased by 15%, aligning with Slip prep availability.</p>
                  </div>
               </div>
            </div>
         </Card>

         <Card className="insight-card" glow="primary">
            <h3><Factory size={18} className="text-primary-light" /> Real-time System of Intelligence</h3>
            <div className="insight-list">
               <div className="insight-item">
                  <img src="https://ui-avatars.com/api/?name=Bob&background=FF5E00&color=fff" alt="Bob" style={{width: 20, borderRadius: '50%'}}/>
                  <div>
                    <p><strong>Bob (Mfg Agent) Intervention:</strong></p>
                    <p>I have dynamically adjusted the drying profile for batch #402 based on environmental humidity to preserve a 24hr lead time.</p>
                    <span>Impact: Prevented 4 hour delay to Kiln scheduling.</span>
                  </div>
               </div>
               <div className="insight-item">
                  <CheckCircle2 size={16} className="text-success" />
                  <div>
                    <p><strong>Inventory Alignment</strong></p>
                    <p>Glaze inventory at 2.1k L is sufficient for the next 4 cycles. Automatic replenishment trigger verified.</p>
                  </div>
               </div>
            </div>
         </Card>
      </div>

    </div>
  );
};

export default PiMake;
