import React, { useState, useEffect, useRef } from 'react';
import { 
  Database, Upload, CloudLightning, Activity, AlertCircle, 
  CheckCircle, FileText, ArrowRight, RefreshCw, Layers
} from 'lucide-react';

export const Unify = () => {
  const [activeTab, setActiveTab] = useState<'federation' | 'ingestion'>('federation');
  const [vibrationSpeed, setVibrationSpeed] = useState(1);
  const [sensorsState, setSensorsState] = useState({ temp: 34.2, vib: 4.8, status: 'NORMAL' });
  const [files, setFiles] = useState([
    { name: 'shipping_manifest_v2.edi', size: '1.2 MB', type: 'EDI 850', status: 'Parsed', date: 'Just now', entities: '54 SKUs, Mativ Hub' },
    { name: 'q4_invoice_8492.pdf', size: '2.4 MB', type: 'PDF Invoice', status: 'Parsed', date: '3 mins ago', entities: '$14,200 total, Supplier Arista' },
    { name: 'lixil_conveyor_vibration_log.csv', size: '4.8 MB', type: 'CSV Telemetry', status: 'Parsing', date: '10 mins ago', entities: 'Scanning sensor data' }
  ]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>(0);

  const connectors = [
    { name: 'SAP S/4HANA Connector', type: 'Zero-Copy Federation', status: 'Active', latency: '12ms', format: 'Apache Iceberg', records: '2.4M records' },
    { name: 'Oracle NetSuite ERP', type: 'Zero-Copy Federation', status: 'Active', latency: '15ms', format: 'Apache Iceberg', records: '1.1M records' },
    { name: 'Salesforce CRM (Retail)', type: 'API Stream', status: 'Active', latency: '42ms', format: 'JSON Log', records: '482k records' },
    { name: 'Workday HR & Expenses', type: 'Batch Sync', status: 'Idle', latency: '2.1s', format: 'Delta Lake', records: '12k records' }
  ];

  // Sensor shifts
  useEffect(() => {
    const timer = setInterval(() => {
      setSensorsState(prev => {
        const tempShift = (Math.random() * 0.4 - 0.2);
        const vibShift = (Math.random() * 0.2 - 0.1) * vibrationSpeed;
        const nextTemp = +(prev.temp + tempShift).toFixed(1);
        const nextVib = +(prev.vib + vibShift).toFixed(2);
        const status = nextVib > 6 ? 'CRITICAL SHIFT' : nextTemp > 38 ? 'OVERHEAT WARNING' : 'NORMAL';
        return { temp: nextTemp, vib: nextVib, status };
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [vibrationSpeed]);

  // Telemetry Canvas Wave Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let offset = 0;
    
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw primary SCADA wave
      ctx.strokeStyle = sensorsState.status !== 'NORMAL' ? '#f43f5e' : '#10b981';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      
      for (let x = 0; x < canvas.width; x++) {
        // Wave frequency changes based on dynamic vibrationSpeed setting
        const freq = 0.02 * vibrationSpeed;
        const amplitude = 22 * Math.sin(offset + x * freq) * Math.cos(x * 0.005);
        const y = canvas.height / 2 + amplitude + (Math.random() * 2 - 1) * 0.5; // add tiny OT sensor noise
        
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Mirror soft flow
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const freq = 0.01 * vibrationSpeed;
        const amplitude = 12 * Math.cos(offset * 0.5 + x * freq);
        const y = canvas.height / 2 + amplitude;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      offset += 0.08 * vibrationSpeed;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [sensorsState, vibrationSpeed]);

  const handleUpload = () => {
    const fileNames = ['invoice_wesco_994.pdf', 'shipping_manifest_mativ_q3.edi', 'boiler_temp_sensor.log'];
    const selected = fileNames[Math.floor(Math.random() * fileNames.length)];
    const newFile = {
      name: selected,
      size: '1.8 MB',
      type: selected.endsWith('.pdf') ? 'PDF Invoice' : selected.endsWith('.edi') ? 'EDI 850' : 'Log Stream',
      status: 'Parsing',
      date: 'Just now',
      entities: 'Extracting semantic nodes via Gemini...'
    };
    setFiles([newFile, ...files]);

    setTimeout(() => {
      setFiles(prev => prev.map(f => f.name === selected ? { ...f, status: 'Parsed', entities: 'Entities mapped. Master Ledger unified.' } : f));
    }, 4000);
  };

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-cyan-400">
          <Database className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider">Layer 1: Pi.Unify</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Master Data Ledger & Ingestion</h2>
        <p className="text-slate-400 text-sm mt-1">
          Engineering real-time data legibility for AI agents by standardizing ERP models onto Apache Iceberg.
        </p>
      </div>

      {/* Sensor SCADA Telemetry HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Waveform Canvas */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                REAL-TIME OT TELEMETRY STREAM (SCADA INGESTION)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Continuous signal feed from Lixil Line 1 assembly plant.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500 font-mono">SIMULATION FREQ:</span>
              <input 
                type="range" 
                min="0.5" 
                max="4" 
                step="0.5" 
                value={vibrationSpeed} 
                onChange={(e) => setVibrationSpeed(+e.target.value)}
                className="w-20 accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="h-44 bg-slate-950/80 rounded-2xl overflow-hidden border border-glass-border relative flex items-center justify-center">
            <canvas ref={canvasRef} width={600} height={176} className="w-full h-full" />
            <div className="absolute top-3 left-4 flex gap-2 font-mono text-[9px]">
              <span className="bg-slate-900/90 text-slate-500 border border-white/5 px-2 py-0.5 rounded">
                RATE: 125 Hz
              </span>
              <span className="bg-slate-900/90 text-slate-500 border border-white/5 px-2 py-0.5 rounded">
                LATENCY: 4.8ms
              </span>
            </div>
          </div>
        </div>

        {/* Telemetry Dials */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between">
          <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-4">OT Sensor Metrics</h3>
          <div className="space-y-5">
            <div className="flex justify-between items-center p-3 bg-white/5 border border-glass-border rounded-xl">
              <div>
                <span className="text-[10px] font-mono text-slate-500 block">CONVEYOR VIBRATION</span>
                <span className="text-xl font-bold text-white font-mono">{sensorsState.vib} mm/s</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                sensorsState.status === 'CRITICAL SHIFT' ? 'bg-red-400/20 text-red-400 animate-pulse' : 'bg-emerald-400/10 text-emerald-400'
              }`}>
                {sensorsState.status === 'CRITICAL SHIFT' ? 'HIGH' : 'STABLE'}
              </span>
            </div>

            <div className="flex justify-between items-center p-3 bg-white/5 border border-glass-border rounded-xl">
              <div>
                <span className="text-[10px] font-mono text-slate-500 block">MOTOR TEMPERATURE</span>
                <span className="text-xl font-bold text-white font-mono">{sensorsState.temp} °C</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                sensorsState.temp > 36 ? 'bg-amber-400/20 text-amber-400' : 'bg-emerald-400/10 text-emerald-400'
              }`}>
                {sensorsState.temp > 36 ? 'WARM' : 'NORMAL'}
              </span>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/10">
              <CloudLightning className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-[11px] text-slate-400 leading-normal font-mono">
                <span className="text-cyan-400 font-bold">GEMINI INTELLIGENCE:</span> Ingestion Framework parses structured sensor waves, mapping anomalies to Bob for defect monitoring.
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-glass-border">
        {['federation', 'ingestion'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-6 py-3 font-semibold text-sm tracking-wider uppercase border-b-2 transition-all ${
              activeTab === tab 
                ? 'border-cyan-400 text-cyan-400' 
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'federation' ? 'Zero-Copy Federation' : 'Unstructured Ingestion Bucket'}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === 'federation' ? (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                Unified ERP Federated Master Ledger
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Connecting core business systems directly without expensive data duplication.</p>
            </div>
            <button className="px-4 py-2 bg-slate-900 border border-glass-border hover:border-cyan-400/40 rounded-xl text-xs font-mono text-cyan-400 flex items-center gap-2 transition-colors">
              <RefreshCw className="w-3.5 h-3.5" /> Force Metadata Re-Sync
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {connectors.map((c, i) => (
              <div key={i} className="glass-panel p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-cyan-400/25 transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-white text-base">{c.name}</h4>
                    <span className="text-[10px] font-mono text-cyan-400 mt-1 block uppercase tracking-wider">{c.type}</span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    c.status === 'Active' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-slate-700/20 text-slate-500'
                  }`}>
                    {c.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-slate-500">
                  <div>FED METRIC: <span className="block text-slate-300 font-semibold">{c.records}</span></div>
                  <div>LATENCY BOUND: <span className="block text-slate-300 font-semibold">{c.latency}</span></div>
                  <div>FORMAT LAYER: <span className="block text-slate-300 font-semibold">{c.format}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Upload className="w-4 h-4 text-purple-400" />
                Unstructured Documents Processing Hub
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Drop files to parse billing schemas and logistical bills-of-lading using Gemini Enterprise.</p>
            </div>
            <button 
              onClick={handleUpload}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-xl text-xs font-semibold text-white flex items-center gap-2 transition-all shadow-lg shadow-purple-500/20"
            >
              <Upload className="w-3.5 h-3.5" /> Ingest Mock Raw File
            </button>
          </div>

          <div className="glass-panel border-2 border-dashed border-slate-800 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 transition-all group">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6 text-purple-400" />
            </div>
            <h4 className="font-bold text-white text-base">Drag & Drop new logistics data here</h4>
            <p className="text-xs text-slate-500 max-w-sm mt-1">Automatic schema extraction and parsing will run immediately. Secure storage in gs://pluto7-raw-ingest-bucket.</p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-mono font-semibold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> gs://pluto7-raw-ingest-bucket
            </h4>
            <div className="glass-panel rounded-2xl overflow-hidden divide-y divide-white/5">
              {files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-slate-400" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-200">{file.name}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5 flex gap-2">
                        <span>{file.size}</span>
                        <span>•</span>
                        <span>{file.type}</span>
                        <span>•</span>
                        <span className="text-cyan-400">{file.entities}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-slate-500">{file.date}</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      file.status === 'Parsed' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-purple-400/10 text-purple-400 animate-pulse'
                    }`}>
                      {file.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
