import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, Eye, ShieldAlert, Cpu, ArrowUp, 
  ArrowLeft, ArrowRight, ArrowDown, Activity, 
  Battery, AlertTriangle, Disc, Thermometer
} from 'lucide-react';

export const Factory = () => {
  const [activeCamera, setActiveCamera] = useState<'conveyor' | 'robot' | 'packaging'>('conveyor');
  const [defectCounter, setDefectCounter] = useState(0);
  const [conveyorStatus, setConveyorStatus] = useState('OPERATIONAL');
  const [spotActive, setSpotActive] = useState(false);
  const [spotBattery, setSpotBattery] = useState(82);
  const [spotLog, setSpotLog] = useState<string[]>(['[SPOT HUD]: Connected to Boston Dynamics grid.', '[SPOT HUD]: Battery warm. Map alignment completed.']);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);

  // Listen to robot dog controls and camera changes from voice commands
  useEffect(() => {
    const handleVoiceSpot = (e: any) => {
      setSpotActive(true);
      logSpotAction("Spot steered via verbal voice override command to main conveyor line.");
    };
    const handleVoiceCamera = () => {
      cycleCamera();
    };

    window.addEventListener('pi-spot-control', handleVoiceSpot);
    window.addEventListener('pi-camera-change', handleVoiceCamera);
    return () => {
      window.removeEventListener('pi-spot-control', handleVoiceSpot);
      window.removeEventListener('pi-camera-change', handleVoiceCamera);
    };
  }, []);

  const cycleCamera = () => {
    setActiveCamera(prev => prev === 'conveyor' ? 'robot' : prev === 'robot' ? 'packaging' : 'conveyor');
  };

  const logSpotAction = (msg: string) => {
    setSpotLog(prev => [`[SPOT HUD]: ${msg}`, ...prev.slice(0, 5)]);
    // Drain battery slightly
    setSpotBattery(b => Math.max(b - 1, 0));
  };

  // Battery charge simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setSpotBattery(b => {
        if (spotActive) {
          const next = b - 1;
          return next > 0 ? next : 0;
        }
        return b;
      });
    }, 15000);
    return () => clearInterval(timer);
  }, [spotActive]);

  // Visual Camera Ingestion Animation on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let posX = 0;
    let defectInterval = 0;
    let hasDefect = false;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background grid lines to represent scanner HUD
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }

      // Conveyor belt track line
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2 + 25);
      ctx.lineTo(canvas.width, canvas.height / 2 + 25);
      ctx.stroke();

      // Conveyor belt rotating wheels
      ctx.fillStyle = '#1e293b';
      for (let wx = 30; wx < canvas.width; wx += 60) {
        ctx.beginPath();
        ctx.arc(wx, canvas.height / 2 + 35, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Scrolling target items along conveyor belt
      const itemSpacing = 160;
      for (let i = -1; i < 4; i++) {
        const x = posX + i * itemSpacing;
        
        // Target shape (e.g. ceramic plate or product)
        if (x > -40 && x < canvas.width + 40) {
          
          // Draw standard ceramic plate outline
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.fillStyle = '#f8fafc';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, canvas.height / 2 - 5, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // inner plate rim
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
          ctx.beginPath();
          ctx.arc(x, canvas.height / 2 - 5, 12, 0, Math.PI * 2);
          ctx.stroke();

          // Inject random defect into one scrolling plate
          if (i === 1 && hasDefect) {
            // Draw cracking defect lines inside center
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(x - 5, canvas.height / 2 - 10);
            ctx.lineTo(x + 5, canvas.height / 2 + 2);
            ctx.lineTo(x - 2, canvas.height / 2 + 8);
            ctx.stroke();

            // Draw glowing RED scanning focus bounding target around the defect plate
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.strokeRect(x - 28, canvas.height / 2 - 33, 56, 56);
            
            // Glowing text alert above target
            ctx.fillStyle = '#ef4444';
            ctx.font = 'bold 9px monospace';
            ctx.fillText("DEFECT DETECTED: 92%", x - 52, canvas.height / 2 - 38);
          }
        }
      }

      // Reticle Scanner Center overlay
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Draw crosshair
      ctx.arc(canvas.width / 2, canvas.height / 2 - 5, 45, 0, Math.PI * 2);
      ctx.moveTo(canvas.width / 2 - 60, canvas.height / 2 - 5);
      ctx.lineTo(canvas.width / 2 + 60, canvas.height / 2 - 5);
      ctx.moveTo(canvas.width / 2, canvas.height / 2 - 65);
      ctx.lineTo(canvas.width / 2, canvas.height / 2 + 55);
      ctx.stroke();

      // Trigger defect alert when defect plate aligns precisely with scanner reticle center
      if (hasDefect && Math.abs((posX + 1 * itemSpacing) - canvas.width / 2) < 6) {
        setDefectCounter(prev => prev + 1);
        setConveyorStatus('DEFECT WARNING - SPEED ADJUSTED');
        // trigger sound feedback or system warning
        setTimeout(() => setConveyorStatus('OPERATIONAL'), 4000);
      }

      // Ingestion scrolling speed
      posX = (posX + 1.2) % itemSpacing;
      
      // Defect interval generator (trigger crack plate every 12 seconds)
      defectInterval++;
      if (defectInterval > 650) {
        hasDefect = true;
        defectInterval = 0;
      } else if (defectInterval === 180) {
        hasDefect = false;
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, []);

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-cyan-400">
          <Camera className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider">Living Factory OT Operations</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Visual Inspection & Robotics</h2>
        <p className="text-slate-400 text-sm mt-1">
          Bridging real-world OT edge signals with agent-driven decision pipelines. Managing Lixil camera scans and Spot robotic dog.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Visual Inspection scanner */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between h-[450px]">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
                <Disc className="w-4 h-4 text-cyan-400 animate-spin" />
                LIVE OT EDGE INGESTION SCANNERS
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Automated defect checks running Vertex AI on local factory node.</p>
            </div>
            
            {/* Feeds Switcher */}
            <div className="flex gap-2">
              {['conveyor', 'robot', 'packaging'].map((feed) => (
                <button
                  key={feed}
                  onClick={() => setActiveCamera(feed as any)}
                  className={`px-3 py-1 text-[10px] font-mono border rounded-full transition-all ${
                    activeCamera === feed 
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                      : 'border-glass-border text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {feed === 'conveyor' ? 'Conveyor 1' : feed === 'robot' ? 'Assembly Spot' : 'Finished Packaging'}
                </button>
              ))}
            </div>
          </div>

          {/* Camera Canvas Portal */}
          <div className="flex-1 bg-slate-950 border border-glass-border rounded-2xl relative overflow-hidden flex items-center justify-center mt-4">
            <canvas ref={canvasRef} width={600} height={260} className="w-full h-full" />
            <div className="animate-scan"></div>

            {/* In-feed alert */}
            {conveyorStatus !== 'OPERATIONAL' && (
              <div className="absolute top-4 right-4 bg-red-600/90 text-white font-mono text-[10px] font-bold px-3 py-1 rounded border border-red-500 flex items-center gap-1.5 animate-cyber-pulse">
                <AlertTriangle className="w-3.5 h-3.5" /> {conveyorStatus}
              </div>
            )}

            <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur border border-glass-border px-3 py-1.5 rounded-lg font-mono text-[9px] text-slate-400">
              CAMERA ID: <span className="text-white font-bold">LIXIL-EDGE-CAM-01</span> | FOCUS: <span className="text-cyan-400 font-bold uppercase">{activeCamera}</span>
            </div>
          </div>
        </div>

        {/* Telemetry sidebar */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[450px]">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-4">Inspection Analytics</h3>
            <div className="space-y-4 font-mono text-xs">
              <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex justify-between items-center">
                <span className="text-slate-500">DEFECTS DETECTED:</span>
                <span className="text-red-400 font-extrabold text-sm">{defectCounter} items</span>
              </div>

              <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex justify-between items-center">
                <span className="text-slate-500">FIRST-PASS YIELD:</span>
                <span className="text-emerald-400 font-extrabold text-sm">99.85%</span>
              </div>

              <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex justify-between items-center">
                <span className="text-slate-500">AI ACCURACY CAP:</span>
                <span className="text-cyan-400 font-extrabold">88% (Lixil case)</span>
              </div>

              <div className="p-3 bg-white/5 border border-glass-border rounded-xl flex justify-between items-center">
                <span className="text-slate-500">SCADA BELT STATE:</span>
                <span className="text-white font-bold">12.5 RPM</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-glass-border">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/10">
              <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-[10px] text-slate-400 leading-normal">
                <span className="text-cyan-400 font-bold font-mono">CONSTRANT LINK:</span> Defect detection feeds directly to Bob (Manufacturing Agent) in the Decisions Layer.
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Boston Dynamics Robot Dog controller */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Spot steering pad */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
                Boston Dynamics Spot Telemetry Panel
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Control dynamic robotic dogs for physical warehouse audits and temperature scans.</p>
            </div>
            
            <button
              onClick={() => {
                setSpotActive(!spotActive);
                logSpotAction(spotActive ? "Disconnected dog telemetry." : "Connected Spot dog to local factory pod.");
              }}
              className={`px-4 py-1.5 rounded-xl font-mono text-xs border font-bold transition-all ${
                spotActive 
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' 
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {spotActive ? 'DISCONNECT SPOT' : 'ESTABLISH CONNECT'}
            </button>
          </div>

          {/* D-Pad controls */}
          <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-4">
            
            {/* Steering D-Pad */}
            <div className="flex flex-col items-center gap-2 w-40">
              <span className="text-[9px] font-mono text-slate-500 mb-1">STEER MANUALLY</span>
              <button 
                onClick={() => logSpotAction("Spot moved forward.")}
                disabled={!spotActive}
                className="w-10 h-10 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 rounded-xl border border-glass-border flex items-center justify-center text-slate-300"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => logSpotAction("Spot rotated left.")}
                  disabled={!spotActive}
                  className="w-10 h-10 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 rounded-xl border border-glass-border flex items-center justify-center text-slate-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => logSpotAction("Spot steered reverse.")}
                  disabled={!spotActive}
                  className="w-10 h-10 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 rounded-xl border border-glass-border flex items-center justify-center text-slate-300"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => logSpotAction("Spot rotated right.")}
                  disabled={!spotActive}
                  className="w-10 h-10 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 rounded-xl border border-glass-border flex items-center justify-center text-slate-300"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Auxiliary actions */}
            <div className="flex flex-col gap-2 w-48 font-mono text-xs">
              <button
                onClick={() => logSpotAction("Spot initiated thermal scan of boiler 04.")}
                disabled={!spotActive}
                className="py-2 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 border border-glass-border rounded-xl text-slate-300 flex items-center justify-center gap-2"
              >
                <Thermometer className="w-4 h-4" /> TAKE THERMAL SCAN
              </button>

              <button
                onClick={() => logSpotAction("Triggered audible whistle audit.")}
                disabled={!spotActive}
                className="py-2 bg-slate-800 disabled:opacity-20 disabled:hover:bg-slate-800 hover:bg-slate-700 border border-glass-border rounded-xl text-slate-300"
              >
                AUDIBLE SCAN WHISTLE
              </button>
            </div>

          </div>
        </div>

        {/* Spot Log Console */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase">Spot Live Telemetry</h3>
              {spotActive && (
                <div className="flex items-center gap-1.5 text-emerald-400 font-mono text-[9px] font-bold">
                  <Battery className="w-3.5 h-3.5 fill-current" /> {spotBattery}%
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-950/80 rounded-2xl border border-glass-border h-48 overflow-auto font-mono text-[9px] space-y-1.5">
              {spotLog.map((log, idx) => (
                <div key={idx} className={log.includes('SPOT HUD') ? 'text-slate-400' : 'text-cyan-400'}>
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 pt-3 border-t border-white/5">
            GKE Node ID: <span className="text-white">spot-edge-pod-99</span>
          </div>
        </div>

      </div>

    </div>
  );
};
