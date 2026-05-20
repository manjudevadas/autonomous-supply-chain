import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, Play, Activity, Layers, Cpu, 
  Sparkles, CheckCircle2, ArrowRight, ShieldAlert
} from 'lucide-react';

export const Decisions = () => {
  const [activeIntent, setActiveIntent] = useState('mativ');
  const [isSimulating, setIsSimulating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [simulationResults, setSimulationResults] = useState<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);

  const intents = [
    { id: 'mativ', label: 'Mativ Supply Recovery', desc: 'Auto-rerouting raw packing cargo around sensed port blockages.', priority: 'P1 CRITICAL' },
    { id: 'lixil', label: 'Lixil Conveyor Tuning', desc: 'Optimize belt speed dynamically to adapt to SCADA temperature spikes.', priority: 'P2 STABLE' },
    { id: 'tacori', label: 'Tacori Safe Stock balance', desc: 'Optimize luxury metals distribution buffer for Q3 demand.', priority: 'P3 STABLE' }
  ];

  // Listen to simulate global voice command
  useEffect(() => {
    const handleVoiceSim = () => {
      triggerSimulation();
    };
    window.addEventListener('pi-simulate', handleVoiceSim);
    return () => window.removeEventListener('pi-simulate', handleVoiceSim);
  }, []);

  const triggerSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setProgress(0);
    setSimulationResults(null);
  };

  // Run Simulation progress loop
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsSimulating(false);
          setSimulationResults({
            runs: '10,000 digital twin runs',
            time: '412 ms solving latency',
            optimalRoute: 'Vendor Route Mativ-D (Ocean Bypass)',
            costAvoidance: '$68,400',
            efficiency: '92.4% forecast mapping'
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [isSimulating]);

  // Simulation Canvas Sweeper Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let points: { x: number; y: number; color: string; size: number }[] = [];
    const makePoints = () => {
      points = [];
      for (let i = 0; i < 40; i++) {
        points.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          color: Math.random() > 0.85 ? '#10b981' : Math.random() > 0.5 ? 'rgba(168, 85, 247, 0.4)' : 'rgba(6, 182, 212, 0.4)',
          size: Math.random() * 3 + 1.5
        });
      }
    };
    makePoints();

    let sweepX = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background network nodes
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i += 2) {
        if (points[i+1]) {
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[i+1].x, points[i+1].y);
          ctx.stroke();
        }
      }

      points.forEach(pt => {
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Active Radar sweep line
      if (isSimulating) {
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sweepX, 0);
        ctx.lineTo(sweepX, canvas.height);
        ctx.stroke();

        // draw radar glow
        const gradient = ctx.createLinearGradient(sweepX - 50, 0, sweepX, 0);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0.08)');
        ctx.fillStyle = gradient;
        ctx.fillRect(sweepX - 50, 0, 50, canvas.height);

        sweepX = (sweepX + 8) % canvas.width;
      }

      // Draw optimal highlight
      if (simulationResults) {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(50, canvas.height / 2);
        ctx.lineTo(canvas.width / 2, canvas.height / 2 - 40);
        ctx.lineTo(canvas.width - 50, canvas.height / 2 + 10);
        ctx.stroke();

        ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2 - 40, 8, 0, Math.PI*2);
        ctx.fill();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '9px monospace';
        ctx.fillText("OPTIMAL ROUTE MATCH", canvas.width / 2 - 45, canvas.height / 2 - 55);
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [isSimulating, simulationResults]);

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-cyan-400">
          <Compass className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider">Layer 3: Pi.Decisions</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Parallel Solving & Simulation Engine</h2>
        <p className="text-slate-400 text-sm mt-1">
          Evaluating hundreds of variables simultaneously to run 10,000+ digital twin simulations in under 60 seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Intent Select Panel */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[420px]">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-1">Execution Intents</h3>
              <p className="text-[11px] text-slate-500 font-mono">Select high-level business goals for the Agent Council.</p>
            </div>
            
            <div className="space-y-3">
              {intents.map((intent) => (
                <div 
                  key={intent.id}
                  onClick={() => {
                    setActiveIntent(intent.id);
                    setSimulationResults(null);
                  }}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    activeIntent === intent.id 
                      ? 'bg-cyan-500/10 border-cyan-500/30' 
                      : 'border-glass-border bg-slate-900/30 hover:bg-white/5'
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-slate-200">{intent.label}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      intent.priority.includes('CRITICAL') ? 'bg-red-400/20 text-red-400' : 'bg-slate-700/30 text-slate-500'
                    }`}>
                      {intent.priority}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1.5 leading-normal font-mono">
                    {intent.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 disabled:border-slate-800 text-slate-950 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
          >
            <Play className="w-4 h-4 fill-current shrink-0" />
            {isSimulating ? 'SIMULATING SWARMS...' : 'EXECUTE RADAR SOLVING SWEEP'}
          </button>
        </div>

        {/* Pathfinder Simulation Graph */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between h-[420px]">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
                <Activity className="w-4 h-4 text-purple-400" />
                DIGITAL TWIN SIMULATION SWEEP RADAR
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Visualizing solver iterations mapping cost vs. delivery times.</p>
            </div>
            
            {isSimulating && (
              <span className="text-[10px] font-mono text-cyan-400 animate-pulse">
                SIMULATION IN PROGRESS... {progress}%
              </span>
            )}
          </div>

          {/* Canvas Plot */}
          <div className="flex-1 bg-slate-950/80 rounded-2xl border border-glass-border relative overflow-hidden flex items-center justify-center mt-4">
            <canvas ref={canvasRef} width={600} height={250} className="w-full h-full" />
            
            {isSimulating && (
              <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 animate-in fade-in duration-200">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-400/20 border-t-cyan-400 animate-spin mb-3"></div>
                <div className="font-mono text-xs font-bold text-white">RUNNING RADIAL PATHFINDING SWARMS</div>
                <div className="text-[10px] text-slate-500 font-mono mt-1">Evaluating 10,000 parameters across SAP and SCADA systems...</div>
              </div>
            )}
            
            {!isSimulating && !simulationResults && (
              <div className="absolute text-center p-6 text-slate-600 font-mono text-xs">
                <Compass className="w-12 h-12 opacity-20 mx-auto mb-2" />
                <span>Radar Standby. Trigger simulation run.</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Simulation Results and Autonomous Exceptions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Swarm Solver Output */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-3xl flex flex-col justify-between h-[360px]">
          <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-4">Solver Outcomes</h3>
          {simulationResults ? (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="p-3 bg-white/5 border border-glass-border rounded-xl">
                <span className="text-[9px] font-mono text-slate-500 block">SIMULATIONS ANALYZED</span>
                <span className="text-base font-bold text-white font-mono">{simulationResults.runs}</span>
              </div>

              <div className="p-3 bg-white/5 border border-glass-border rounded-xl">
                <span className="text-[9px] font-mono text-slate-500 block">SOLVER LATENCY</span>
                <span className="text-base font-bold text-cyan-400 font-mono">{simulationResults.time}</span>
              </div>

              <div className="p-3 bg-white/5 border border-glass-border rounded-xl">
                <span className="text-[9px] font-mono text-slate-500 block">OPTIMAL RECOMMENDATION</span>
                <span className="text-xs font-bold text-purple-400 font-mono">{simulationResults.optimalRoute}</span>
              </div>

              <div className="flex justify-between items-center text-xs font-mono pt-2">
                <span className="text-slate-500">COST AVOIDANCE:</span>
                <span className="text-emerald-400 font-bold">{simulationResults.costAvoidance}</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center h-48 text-slate-600">
              <Activity className="w-10 h-10 opacity-25 mb-1.5" />
              <p className="text-xs font-mono">No active metrics.</p>
              <p className="text-[9px] text-slate-500 max-w-[160px] mt-1">Execute solver sweep to compile parameters.</p>
            </div>
          )}
          
          <div className="pt-4 border-t border-glass-border text-[10px] font-mono text-slate-500">
            Intellience: <span className="text-white">Parallel Solver Swarm v1.4</span>
          </div>
        </div>

        {/* Autonomous Resolution Alert Log */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                AUTONOMOUS EXCEPTION RESOLUTION LOG
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Recent automatic mitigations executed directly inside legacy ERP endpoints.</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          </div>

          <div className="flex-1 overflow-auto space-y-3 max-h-56 pr-1 font-mono text-xs">
            <div className="p-3 bg-slate-900/60 border border-glass-border rounded-xl flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold">[AUTO-RESOLVED]</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Ron forecast sensor adjusted for Ohio snowstorms. Safety stocks updated +15% in NetSuite.</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 ml-2" />
            </div>

            <div className="p-3 bg-slate-900/60 border border-glass-border rounded-xl flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold">[AUTO-RESOLVED]</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Victor verified on-time delivery for Supplier Arista. Automatic shipping payment released.</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 ml-2" />
            </div>

            <div className="p-3 bg-slate-900/60 border border-glass-border rounded-xl flex justify-between items-center opacity-60">
              <div>
                <span className="text-slate-500 font-bold">[ROUTINE LOG]</span>
                <p className="text-[11px] text-slate-500 mt-0.5">SCADA vibration dials scanned. Factory Edge line conveyor metrics within 1.2% dev tolerance limit.</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 shrink-0 ml-2" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
