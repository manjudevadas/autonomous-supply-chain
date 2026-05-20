import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, AlertTriangle, ShieldAlert, Sparkles, CheckCircle2, 
  Cpu, Layers, Zap, Clock, ShieldCheck, Database, ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const [latency, setLatency] = useState(12);
  const [activeAlerts, setActiveAlerts] = useState<string[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<any>(null);

  // Fake live telemetry shifts
  useEffect(() => {
    const timer = setInterval(() => {
      setLatency(prev => {
        const change = Math.floor(Math.random() * 3) - 1;
        const next = prev + change;
        return next > 8 && next < 18 ? next : prev;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Listen for emergency stop
  useEffect(() => {
    const handleStop = () => {
      setActiveAlerts(prev => [...prev, "EMERGENCY HALT ACTIVE: All agent swarms halted."]);
    };
    window.addEventListener('pi-emergency-stop', handleStop);
    return () => window.removeEventListener('pi-emergency-stop', handleStop);
  }, []);

  const kpis = [
    { 
      label: '2:10 Revenue Comet', 
      val: '+2.14%', 
      desc: 'Target: 2% Revenue Lift. $65.4M Savings Realized', 
      icon: TrendingUp, 
      color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30' 
    },
    { 
      label: 'Planning Error Chameleon', 
      val: '-10.8%', 
      desc: 'Target: 10% Planning Error Reduction', 
      icon: ShieldCheck, 
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30' 
    },
    { 
      label: 'Decision Latency', 
      val: `${latency}ms`, 
      desc: 'Core solving: 12ms / End-to-End: 47s (MRP era: weeks)', 
      icon: Clock, 
      color: 'from-purple-500/20 to-indigo-500/10 text-purple-400 border-purple-500/30' 
    },
    { 
      label: 'Curator Swarm Ratio', 
      val: '50:1', 
      desc: '1 Human Curator orchestrates 50 Autonomous Agents', 
      icon: Cpu, 
      color: 'from-pink-500/20 to-rose-500/10 text-rose-400 border-rose-500/30' 
    }
  ];

  const agentCouncil = [
    { name: 'Ron', domain: 'Demand Planning', status: 'Sensing', load: '14%', confidence: '94%', details: 'Analyzing market signals & Google Trends to anticipate Lixil inventory surges.', target: 'BigQuery / Vertex AI' },
    { name: 'Kassy', domain: 'Inventory Positioning', status: 'Optimizing', load: '28%', confidence: '96%', details: 'Optimizing warehouse stock levels at Mativ hubs using real-time shipment feeds.', target: 'NetSuite ERP' },
    { name: 'Victor', domain: 'Vendor Management', status: 'Auditing', load: '8%', confidence: '91%', details: 'Auditing supplier on-time delivery metrics. Flagged Wesco shipment delay.', target: 'SAP S/4HANA' },
    { name: 'Bob', domain: 'Autonomous Manufacturing', status: 'Monitoring', load: '45%', confidence: '98%', details: 'OT/SCADA defect detection active. Scanning conveyor line cameras.', target: 'Factory Edge / IoT' },
    { name: 'Will', domain: 'Returns Logistics', status: 'Standby', load: '0%', confidence: '95%', details: 'Automated return authorization processing and warranty validation checks.', target: 'Salesforce CRM' },
    { name: 'Krystal', domain: 'SCM Monitoring', status: 'Sensing', load: '12%', confidence: '97%', details: 'Cross-cloud digital control tower monitoring container tracks on the open ocean.', target: 'Crosscloud Interconnect' },
    { name: 'Alex', domain: 'Finance Planning', status: 'Balancing', load: '5%', confidence: '93%', details: 'Expense reconciliation automation & budget updates based on inventory shifts.', target: 'Workday ERP' },
    { name: 'Sam', domain: 'Supplier Negotiator', status: 'Negotiating', load: '22%', confidence: '90%', details: 'Automated B2B supplier price negotiations and dynamic catalog syncing.', target: 'SAP Ariba' }
  ];

  const decisionLedgers = [
    { intent: 'INT-MATIV-803', explanation: 'Kassy ordered 4,200 units of safety stock due to a sensed weather disruption in Ohio. 96% confidence.', hash: '0x8f7c9e', erp: 'SAP-5928', time: '10:45 AM' },
    { intent: 'INT-LIXIL-201', explanation: 'Bob detected surface defects in Ceramic Lot 942. Conveyor belt speed reduced 10% to prevent waste.', hash: '0x12a9bc', erp: 'OT-Edge-02', time: '10:41 AM' },
    { intent: 'INT-WESCO-774', explanation: 'Victor automated Wesco invoice validation & completed payment release in Workday. $12,400 saved.', hash: '0xef89d2', erp: 'Workday-049', time: '10:30 AM' },
    { intent: 'INT-ARISTA-110', explanation: 'Ron updated Q3 demand forecast for copper wiring, triggering Sam to reserve pricing contract.', hash: '0x3c7e4a', erp: 'Ariba-992', time: '10:14 AM' }
  ];

  return (
    <div className="space-y-8 select-none">
      {/* Header and Swarm Status */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-xs font-mono font-semibold tracking-wider text-cyan-400 uppercase">System of Action - Planning 3.0</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500 mt-1">
            Pi Agent OS Command Center
          </h2>
          <p className="text-slate-400 mt-1 text-sm">
            Continuous, autonomous orchestration running on Google Cloud GKE. Currently managing Mativ & Lixil Living Factories.
          </p>
        </div>

        {/* Swarm State badge */}
        <div className="flex items-center gap-3 bg-slate-900/60 border border-glass-border px-4 py-2.5 rounded-2xl">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></div>
          <div className="text-xs font-mono">
            <span className="text-slate-500">ACTIVE SWARMS:</span> <span className="text-cyan-400 font-bold">50 AGENTS ONLINE</span>
          </div>
        </div>
      </div>

      {/* Emergency Rollback Alerts */}
      {activeAlerts.length > 0 && (
        <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/30 flex items-start gap-3 animate-cyber-pulse">
          <ShieldAlert className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-destructive">Emergency Halt Triggered</div>
            <p className="text-xs text-slate-400 mt-0.5">{activeAlerts[activeAlerts.length - 1]}</p>
          </div>
        </div>
      )}

      {/* 2:10 Scorecard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div 
            key={idx} 
            className={`glass-panel p-6 rounded-2xl border bg-gradient-to-br ${kpi.color} shadow-lg relative overflow-hidden`}
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold tracking-wider font-mono opacity-80 uppercase">{kpi.label}</span>
              <kpi.icon className="w-5 h-5 opacity-70" />
            </div>
            <div className="text-3xl font-extrabold tracking-tight mt-3">{kpi.val}</div>
            <div className="text-xs opacity-60 mt-2 leading-relaxed">{kpi.desc}</div>
          </div>
        ))}
      </div>

      {/* Main Swarm Console and Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Swarm Console */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Agent Council Swarm Console
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Click an agent to view operational parameters and target systems.</p>
            </div>
            <span className="text-xs font-mono bg-white/5 border border-glass-border px-3 py-1 rounded-full text-slate-400">
              50:1 Swarms Active
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agentCouncil.map((agent, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedAgent(agent)}
                className={`p-4 rounded-2xl glass-panel-hover border cursor-pointer ${
                  selectedAgent?.name === agent.name 
                    ? 'bg-cyan-500/10 border-cyan-500/30' 
                    : 'border-glass-border bg-slate-900/30'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">
                      {agent.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{agent.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{agent.domain}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    agent.status === 'Sensing' ? 'bg-cyan-400/10 text-cyan-400' :
                    agent.status === 'Optimizing' ? 'bg-emerald-400/10 text-emerald-400' :
                    agent.status === 'Auditing' ? 'bg-amber-400/10 text-amber-400' :
                    agent.status === 'Monitoring' ? 'bg-purple-400/10 text-purple-400' :
                    'bg-slate-700/20 text-slate-500'
                  }`}>
                    {agent.status}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-3 text-xs font-mono text-slate-400 pt-2 border-t border-white/5">
                  <div>Load: <span className="text-white font-semibold">{agent.load}</span></div>
                  <div>Trust: <span className="text-white font-semibold">{agent.confidence}</span></div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Agent HUD Drawer */}
          {selectedAgent && (
            <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-glass-border animate-in fade-in duration-200">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm text-cyan-400 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" /> Agent Card: {selectedAgent.name}
                  </h4>
                  <div className="text-xs text-slate-400 mt-1">{selectedAgent.details}</div>
                </div>
                <button 
                  onClick={() => setSelectedAgent(null)}
                  className="text-xs font-mono text-slate-500 hover:text-slate-300"
                >
                  [DISMISS]
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-3 border-t border-white/5 text-[10px] font-mono text-slate-500">
                <div>TARGET ENVIRONMENT:<span className="block text-white font-semibold">{selectedAgent.target}</span></div>
                <div>INTELLIGENCE LAYER:<span className="block text-white font-semibold">Gemini Flash-1.5</span></div>
                <div>A2A CARD STATUS:<span className="block text-emerald-400 font-semibold">VALIDATED</span></div>
                <div>DECISION BOUNDARY:<span className="block text-purple-400 font-semibold">&lt; $50k Autonomy</span></div>
              </div>
            </div>
          )}
        </div>

        {/* AI Decision Ledger */}
        <div className="glass-panel rounded-3xl p-6 flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" />
                Immutable A-DeL Feed
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">XAI Decision Ledger (BigQuery ground)</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
          </div>

          <div className="flex-1 overflow-auto space-y-4 pr-1">
            {decisionLedgers.map((block, idx) => (
              <div 
                key={idx} 
                className="p-3 bg-slate-900/60 rounded-xl border border-glass-border flex flex-col gap-2 relative overflow-hidden group"
              >
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded">
                    {block.intent}
                  </span>
                  <span className="text-slate-500">{block.time}</span>
                </div>

                <p className="text-xs text-slate-300 leading-normal">
                  {block.explanation}
                </p>

                <div className="flex justify-between items-center mt-1 pt-2 border-t border-white/5 text-[9px] font-mono text-slate-500">
                  <div className="flex items-center gap-1">
                    <span>Target:</span>
                    <span className="text-slate-300">{block.erp}</span>
                  </div>
                  <div className="flex items-center gap-1 cursor-pointer hover:text-cyan-400">
                    <span>Block:</span>
                    <span className="text-slate-400 underline">{block.hash}</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-glass-border flex justify-between items-center">
            <span className="text-[10px] font-mono text-slate-500">Audit Trail Security level: SHA-256</span>
            <button className="text-xs font-mono text-cyan-400 hover:underline">View All Ledger Logs</button>
          </div>
        </div>

      </div>

      {/* Living Factory Sensor Quick HUD */}
      <div className="glass-panel p-6 rounded-3xl">
        <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-emerald-400" />
          Active Telemetry Feeds: Living Factory Sensor Grid
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-900/40 rounded-2xl border border-glass-border">
            <div className="text-xs font-mono text-slate-500">CONVEYOR HYDRAULICS</div>
            <div className="flex justify-between items-baseline mt-2">
              <span className="text-2xl font-extrabold text-white">418 Pa</span>
              <span className="text-xs font-mono text-emerald-400">NORMAL</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full w-[72%]"></div>
            </div>
          </div>

          <div className="p-4 bg-slate-900/40 rounded-2xl border border-glass-border">
            <div className="text-xs font-mono text-slate-500">ASSEMBLY THERMAL SCANS</div>
            <div className="flex justify-between items-baseline mt-2">
              <span className="text-2xl font-extrabold text-white">34.2 °C</span>
              <span className="text-xs font-mono text-emerald-400">STEADY</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full w-[45%]"></div>
            </div>
          </div>

          <div className="p-4 bg-slate-900/40 rounded-2xl border border-glass-border">
            <div className="text-xs font-mono text-slate-500">VISUAL DEFECT INSPECTIONS</div>
            <div className="flex justify-between items-baseline mt-2">
              <span className="text-2xl font-extrabold text-white">99.85%</span>
              <span className="text-xs font-mono text-cyan-400">FIRST-PASS YIELD</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-cyan-400 h-full rounded-full w-[94%]"></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
