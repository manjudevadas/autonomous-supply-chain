import React, { useState, useEffect } from 'react';
import { 
  Shield, Key, Eye, HelpCircle, ShieldCheck, 
  ShieldAlert, RefreshCw, Lock, Unlock, HelpCircle as HelpIcon,
  X, CheckCircle, Terminal
} from 'lucide-react';

export const ShieldPage = () => {
  const [emergencyHalt, setEmergencyHalt] = useState(false);
  const [showSecurityLock, setShowSecurityLock] = useState(false);
  const [authCode, setAuthCode] = useState('');
  const [selectedGate, setSelectedGate] = useState<string | null>('sensing');
  const [rollbacks, setRollbacks] = useState<string[]>([]);

  // Listen to emergency voice command
  useEffect(() => {
    const handleVoiceStop = () => {
      triggerEmergencyHalt();
    };
    window.addEventListener('pi-emergency-stop', handleVoiceStop);
    return () => window.removeEventListener('pi-emergency-stop', handleVoiceStop);
  }, []);

  const triggerEmergencyHalt = () => {
    setEmergencyHalt(true);
    setRollbacks([
      '[10:45:10] HALT BROADCAST: Shutting down all active agent swarms...',
      '[10:45:11] API COMMAND: Restricting Google GKE container cluster pods.',
      '[10:45:12] SAP S/4HANA: Rolling back uncommitted purchase order transaction...',
      '[10:45:13] NETSUITE ERP: Resetting safety stock bounds to safe defaults (20%).',
      '[10:45:14] SYSTEM SHIELD: Lock state: COMPLETED. Terminal restricted.'
    ]);
  };

  const verifyLockCode = () => {
    if (authCode === '1234' || authCode.toLowerCase() === 'admin') {
      setEmergencyHalt(false);
      setShowSecurityLock(false);
      setAuthCode('');
      setRollbacks([]);
    } else {
      alert('Security Auth Code Mismatch. Reset rejected.');
    }
  };

  const agentBadges = [
    { name: 'Ron', role: 'Demand Planner', scope: 'BigQuery Read / Semantic write', limit: 'N/A', hash: 'sha256:8f7e91d...' },
    { name: 'Kassy', role: 'Inventory Reposition', scope: 'NetSuite Write / SCM Read', limit: '< $50,000 / day', hash: 'sha256:0a2c99b...' },
    { name: 'Bob', role: 'Visual Defect Ingest', scope: 'SCADA write / Camera stream', limit: 'Edge Local only', hash: 'sha256:ef44b72...' },
    { name: 'Alex', role: 'Expense Automation', scope: 'Workday Write / Budget Read', limit: '< $10,000 / txn', hash: 'sha256:3d90e21...' }
  ];

  return (
    <div className="space-y-8 select-none relative">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-cyan-400">
          <Shield className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider">Layer 4: Pi.Shield</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Autonomous Agentic Governance & Security</h2>
        <p className="text-slate-400 text-sm mt-1">
          Enforcing non-human credential badging, tracing Glassbox explainability paths, and maintaining immutable audit ledgers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Glassbox reasoning path */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between min-h-[400px]">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              GLASSBOX DECISION REASONING PATH
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Vertical diagnostic trace of an agent order negotiation. Click a logic gate to inspect.</p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-6 flex-1 py-4">
            
            {/* Logic Gates Tree Flow */}
            <div className="flex flex-col gap-4 relative pl-4 border-l border-glass-border w-full md:w-1/2">
              {[
                { id: 'sensing', label: '1. SENSORY INGESTION', desc: 'Ron detected port delay anomaly (Ohio weather).' },
                { id: 'twin', label: '2. SEMANTIC DIGITAL TWIN', desc: 'Mapped constraints and Lead Time adjustments.' },
                { id: 'simulate', label: '3. PARALLEL SOLVER SWEEP', desc: 'Ran 10k digital twin simulations for best path.' },
                { id: 'governance', label: '4. GOVERNANCE SHIELD', desc: 'Verified least privilege budget limit ($50k).' },
                { id: 'commit', label: '5. SAP TRANSACT COMMIT', desc: 'Order committed to SAP ERP. A-DeL blockchain ledger logged.' }
              ].map((gate) => (
                <div 
                  key={gate.id}
                  onClick={() => setSelectedGate(gate.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedGate === gate.id 
                      ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' 
                      : 'border-glass-border bg-slate-900/30 text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <div className="text-xs font-bold font-mono">{gate.label}</div>
                  <div className="text-[10px] opacity-70 mt-0.5 font-mono">{gate.desc}</div>
                </div>
              ))}
            </div>

            {/* Logical Gate Explainability HUD */}
            <div className="glass-panel p-5 rounded-2xl w-full md:w-1/2 bg-slate-900/40 border-glass-border flex flex-col justify-between h-64">
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Explainable AI (XAI) Node Inspector</span>
                
                {selectedGate === 'sensing' && (
                  <div className="mt-3 space-y-2 animate-in fade-in duration-200">
                    <h4 className="text-xs font-bold text-slate-200">SIGNAL ANALYSIS GATEWAY</h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                      "Ron parsed unstructured PDF bills-of-lading and cross-referenced with weather sensor logs, detecting a probable 48h shipping port delay in Ohio."
                    </p>
                    <div className="text-[9px] font-mono text-slate-500 pt-1">DATA BASELINE: GCS gs://pluto7-raw-ingest</div>
                  </div>
                )}

                {selectedGate === 'twin' && (
                  <div className="mt-3 space-y-2 animate-in fade-in duration-200">
                    <h4 className="text-xs font-bold text-slate-200">SEMANTIC ONTOLOGICAL GRAPH</h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                      "Mapped Port Ohio shipping delay to Lixil Ceramic factory. Recalculated active warehouse lead times from 5 days to 7.2 days."
                    </p>
                    <div className="text-[9px] font-mono text-slate-500 pt-1">RULE MAP: Constraint Store #CON-592</div>
                  </div>
                )}

                {selectedGate === 'simulate' && (
                  <div className="mt-3 space-y-2 animate-in fade-in duration-200">
                    <h4 className="text-xs font-bold text-slate-200">PARALLEL SWARM SIMULATOR</h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                      "Swarms ran 10,000 route alternates. Route C (Ocean cargo bypass) proved optimal, reducing cost surge by 15% and safety stock carry cost by 25%."
                    </p>
                    <div className="text-[9px] font-mono text-slate-500 pt-1">SOLVER ENGINE: Pathfinder Swarm v1.4</div>
                  </div>
                )}

                {selectedGate === 'governance' && (
                  <div className="mt-3 space-y-2 animate-in fade-in duration-200">
                    <h4 className="text-xs font-bold text-slate-200">LEAST PRIVILEGE COMPLIANCE</h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                      "Pi Shield checked transaction value ($14,200). Verified value satisfies Kassy's non-human daily boundary limit of $50,000. Access GRANTED."
                    </p>
                    <div className="text-[9px] font-mono text-slate-500 pt-1">POLICY BADGE: WIF SHA-256 Token</div>
                  </div>
                )}

                {selectedGate === 'commit' && (
                  <div className="mt-3 space-y-2 animate-in fade-in duration-200">
                    <h4 className="text-xs font-bold text-slate-200">TRANSACTION COMMIT CONFIRMATION</h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                      "Committed secure purchase order to SAP S/4HANA via secure API. Logged immutable audit trail block hash 0x8f7c9e in BigQuery A-DeL."
                    </p>
                    <div className="text-[9px] font-mono text-slate-500 pt-1">SAP TRANS ID: SAP-PO-99201a</div>
                  </div>
                )}
              </div>

              <div className="text-[10px] font-mono text-slate-500 mt-2">
                Audit Trail Authority: <span className="text-emerald-400">VERIFIED SYSTEM ACTION</span>
              </div>
            </div>

          </div>
        </div>

        {/* The Big Red Button Security Panel */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between min-h-[400px]">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-1">OS Security Control Panel</h3>
            <p className="text-[11px] text-slate-500 font-mono">Platform-wide emergency kill switch and rollback console.</p>
          </div>

          <div className="flex flex-col items-center justify-center py-6 text-center">
            <button
              onClick={() => {
                if (emergencyHalt) {
                  setShowSecurityLock(true);
                } else {
                  triggerEmergencyHalt();
                }
              }}
              className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center font-black text-xs transition-all duration-300 shadow-2xl relative group ${
                emergencyHalt 
                  ? 'bg-red-600 border-red-500 text-white animate-cyber-pulse shadow-red-600/40' 
                  : 'bg-slate-900 border-slate-700 text-red-500 hover:bg-red-950/20 hover:border-red-500 shadow-black'
              }`}
            >
              {emergencyHalt ? (
                <>
                  <ShieldAlert className="w-8 h-8 animate-bounce mb-1" />
                  <span>OS HALTED</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-8 h-8 mb-1 opacity-70 group-hover:opacity-100" />
                  <span>BIG RED</span>
                  <span className="text-[9px] font-mono tracking-widest font-normal opacity-60 mt-0.5">BUTTON</span>
                </>
              )}
            </button>
            <div className="text-xs font-mono text-slate-400 mt-4 leading-normal">
              {emergencyHalt ? (
                <span className="text-red-500 font-bold block">ALL RUNNING SWARMS LOCKED. ROLLBACKS IN PROGRESS.</span>
              ) : (
                <span>OS Status: <span className="text-emerald-400 font-bold">SECURE OPERATIONAL MODE</span></span>
              )}
            </div>
          </div>

          {/* Rollbacks Log */}
          <div className="p-3 bg-slate-950/80 rounded-2xl border border-glass-border h-32 overflow-auto font-mono text-[9px]">
            {rollbacks.length > 0 ? (
              rollbacks.map((log, idx) => (
                <div key={idx} className="text-red-400 mb-1 leading-relaxed">
                  {log}
                </div>
              ))
            ) : (
              <div className="text-slate-500 text-center flex flex-col justify-center items-center h-full">
                <Terminal className="w-5 h-5 opacity-30 mb-1" />
                <span>ROLLBACK MONITOR STANDBY</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Non-Human Agent Identity and Badging */}
      <div className="glass-panel p-6 rounded-3xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Key className="w-4 h-4 text-cyan-400" />
              Non-Human Agent Identity Registry (Workload Identity badging)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Enforcing least privilege scopes tied directly to cryptographic identities in GKE clusters.</p>
          </div>
          <span className="text-xs font-mono text-slate-400">4 Registered Tokens</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left text-slate-400">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">AGENT ID</th>
                <th className="px-4 py-3">ASSIGNED ROLE</th>
                <th className="px-4 py-3">PRIVILEGE SCHEME API SCOPES</th>
                <th className="px-4 py-3">DAILY BUDGET BOUNDARY</th>
                <th className="px-4 py-3 rounded-r-lg">CRYPTOGRAPHIC TOKEN HASH</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {agentBadges.map((badge, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    {badge.name}
                  </td>
                  <td className="px-4 py-3.5">{badge.role}</td>
                  <td className="px-4 py-3.5 text-cyan-400 font-bold">{badge.scope}</td>
                  <td className="px-4 py-3.5 text-purple-400 font-bold">{badge.limit}</td>
                  <td className="px-4 py-3.5 opacity-60 text-[10px]">{badge.hash}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Auth Modal Drawer */}
      {showSecurityLock && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-6 z-50 animate-in fade-in duration-200">
          <div className="glass-panel p-6 rounded-3xl max-w-md w-full border-glow-cyan">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Lock className="w-4 h-4 text-cyan-400 animate-pulse" />
                  OS Security Reset Requested
                </h4>
                <p className="text-xs text-slate-400 mt-1">Input security authority code to restore swarm operations and reset rollbacks.</p>
              </div>
              <button 
                onClick={() => setShowSecurityLock(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-slate-500 mb-1.5">CURATOR VERIFICATION CODE</label>
                <input
                  type="password"
                  value={authCode}
                  onChange={(e) => setAuthCode(e.target.value)}
                  placeholder="Enter code (Hint: admin)"
                  className="w-full bg-[#020617] border border-slate-700 rounded-xl py-3 px-4 font-mono text-sm focus:outline-none focus:border-cyan-500 text-white transition-all"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowSecurityLock(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl border border-glass-border transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={verifyLockCode}
                  className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Confirm Authority
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ShieldPage;
