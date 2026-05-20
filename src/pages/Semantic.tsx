import React, { useState, useEffect, useRef } from 'react';
import { 
  GitBranch, HelpCircle, Check, AlertCircle, 
  Map, Sparkles, BookOpen, Layers, CheckCircle
} from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'supplier' | 'factory' | 'client';
  x: number;
  y: number;
  details: string;
  constraints: string;
}

export const Semantic = () => {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [disambiguationQueue, setDisambiguationQueue] = useState([
    { 
      id: 'Q-984',
      agent: 'Ron', 
      term: 'Demand Anomaly Sensed',
      context: 'Spike of +35% in Lixil Ceramic order rates detected.',
      question: 'Is this spike driven by active promotional campaigns or actual market consumption shift?',
      options: [
        { label: 'Promotional Campaign (temporary stock position)', value: 'promo' },
        { label: 'Market Structural Shift (permanent safety stock change)', value: 'shift' }
      ]
    },
    { 
      id: 'Q-104',
      agent: 'Kassy', 
      term: 'Safety Stock Replenishment',
      context: 'Mativ Hub inventory dropped below critical threshold (20%).',
      question: 'Which raw materials reserve contract should be used for immediate replenishment?',
      options: [
        { label: 'Sourcing Contract A (Fixed price, 5-day lead time)', value: 'contract_a' },
        { label: 'Sourcing Contract B (Spot price +15%, 24h express lead)', value: 'contract_b' }
      ]
    }
  ]);
  const [memoryGlossary, setMemoryGlossary] = useState([
    { term: 'Demand', type: 'Formula Store', definition: 'Sum of active EDI orders + weather-sensed trends - returns volume' },
    { term: 'Safety Stock Limit', type: 'Constraint Logic', definition: 'Minimum stock equivalent to 14 days of average lead time' },
    { term: 'OTD Threshold', type: 'KPI Standard', definition: 'Supplier on-time delivery must remain above 92.5% per contract' }
  ]);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const nodes: Node[] = [
    { id: 'mativ', label: 'Mativ Raw Supplier', type: 'supplier', x: 80, y: 150, details: 'Mativ Inc. supplies custom raw materials for packaging.', constraints: 'OTD limit: 92% | Lead time: 5 days' },
    { id: 'seagate', label: 'Seagate Electronics', type: 'supplier', x: 80, y: 50, details: 'Seagate provides controller chips and IoT sensory devices.', constraints: 'MOQ: 10,000 units | Custom lead: 12 days' },
    { id: 'factory1', label: 'Lixil Living Factory', type: 'factory', x: 260, y: 100, details: 'Central assembly and production plant running continuous SCADA.', constraints: 'Daily capacity: 45k units | 12 defect inspection cameras active' },
    { id: 'w1', label: 'Warehouse Hub A', type: 'factory', x: 380, y: 100, details: 'Central storage hub for finished inventory distribution.', constraints: 'Capacity: 150k units | Safety Stock limit: 20%' },
    { id: 'lixil_retail', label: 'Lixil Distribution', type: 'client', x: 540, y: 50, details: 'Global wholesale distribution network for residential ceramic fixtures.', constraints: 'Annual commitment: $140M | Delivery buffer: 48h' },
    { id: 'budweiser', label: 'Anheuser-Busch InBev', type: 'client', x: 540, y: 150, details: 'Mativ materials final packaging destination.', constraints: 'Order frequency: Bi-weekly | S&OP priority: High' }
  ];

  // Draw Digital Twin Graph
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connecting edges
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
    ctx.lineWidth = 2;
    const drawLine = (from: Node, to: Node) => {
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    };

    // Draw links
    drawLine(nodes[0], nodes[2]); // Mativ -> Factory
    drawLine(nodes[1], nodes[2]); // Seagate -> Factory
    drawLine(nodes[2], nodes[3]); // Factory -> Warehouse
    drawLine(nodes[3], nodes[4]); // Warehouse -> Lixil client
    drawLine(nodes[3], nodes[5]); // Warehouse -> Budweiser client

    // Pulsing signal particles along edges
    const pulseOffset = (Date.now() / 15) % 100;
    ctx.fillStyle = '#06b6d4';
    const drawParticle = (from: Node, to: Node) => {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const x = from.x + dx * (pulseOffset / 100);
      const y = from.y + dy * (pulseOffset / 100);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    };

    drawParticle(nodes[0], nodes[2]);
    drawParticle(nodes[2], nodes[3]);
    drawParticle(nodes[3], nodes[4]);

    // Draw Nodes
    nodes.forEach(node => {
      // Glow rings around hover
      if (selectedNode?.id === node.id) {
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = node.type === 'supplier' ? '#3b82f6' : node.type === 'factory' ? '#a855f7' : '#10b981';
      ctx.beginPath();
      ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Node text labels
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '10px monospace';
      ctx.fillText(node.label, node.x - 45, node.y - 18);
    });

  }, [selectedNode]);

  // Resolve Disambiguation
  const handleResolve = (qid: string, chosenVal: string) => {
    const resolvedItem = disambiguationQueue.find(q => q.id === qid);
    if (!resolvedItem) return;

    // Remove from queue
    setDisambiguationQueue(prev => prev.filter(q => q.id !== qid));

    // Log to Memory Glossary
    const newEntry = {
      term: resolvedItem.term,
      type: 'Curated Rule',
      definition: `Vocal resolution: user confirmed context behavior "${chosenVal}" for ${resolvedItem.agent}'s logic.`
    };
    setMemoryGlossary(prev => [newEntry, ...prev]);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Detect if clicked near any node (radius threshold 15px)
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt((node.x - clickX) ** 2 + (node.y - clickY) ** 2);
      return distance < 18;
    });

    if (clickedNode) {
      setSelectedNode(clickedNode);
    } else {
      setSelectedNode(null);
    }
  };

  return (
    <div className="space-y-8 select-none">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 text-cyan-400">
          <GitBranch className="w-4 h-4" />
          <span className="text-xs font-mono font-semibold uppercase tracking-wider">Layer 2: Pi.Semantic</span>
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight mt-1 text-white">Digital Twin Ontology & Grounding</h2>
        <p className="text-slate-400 text-sm mt-1">
          Modeling multi-channel constraints and formalizing semantic terminology to eliminate AI hallucination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Interactive Digital Twin Diagram */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col justify-between h-[450px]">
          <div>
            <h3 className="text-sm font-semibold text-slate-300 font-mono flex items-center gap-2">
              <Map className="w-4 h-4 text-cyan-400" />
              INTERACTIVE VALUE CHAIN DIGITAL TWIN
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Click on a glowing node to inspect lead times, bill-of-materials, and capacity rules.</p>
          </div>

          <div className="flex-1 bg-slate-950/80 rounded-2xl border border-glass-border overflow-hidden relative flex items-center justify-center cursor-pointer mt-4">
            <canvas 
              ref={canvasRef} 
              width={620} 
              height={320} 
              onClick={handleCanvasClick}
              className="w-full h-full" 
            />
            {/* Legend */}
            <div className="absolute bottom-3 left-4 flex gap-4 font-mono text-[9px]">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> SUPPLIERS</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> CORE OPERATIONS</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> ENTERPRISE CLIENTS</div>
            </div>
          </div>
        </div>

        {/* Selected Node Constraints Sidebar */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[450px]">
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 font-mono uppercase mb-4">Ontology Inspector</h3>
            {selectedNode ? (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${
                    selectedNode.type === 'supplier' ? 'bg-blue-500/20 text-blue-400' :
                    selectedNode.type === 'factory' ? 'bg-purple-500/20 text-purple-400' :
                    'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {selectedNode.label[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{selectedNode.label}</h4>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{selectedNode.type} Node</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/60 border border-glass-border rounded-xl">
                  <span className="text-[9px] font-mono text-slate-500 block">SEMANTIC CONTEXT</span>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{selectedNode.details}</p>
                </div>

                <div className="p-3 bg-slate-900/60 border border-glass-border rounded-xl">
                  <span className="text-[9px] font-mono text-slate-500 block">OPERATIONAL CONSTRAINTS</span>
                  <p className="text-xs text-cyan-400 font-mono mt-1 leading-relaxed">{selectedNode.constraints}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-56 text-slate-600">
                <HelpCircle className="w-12 h-12 opacity-25 mb-2" />
                <p className="text-xs font-mono">No node selected.</p>
                <p className="text-[10px] text-slate-500 max-w-[180px] mt-1">Select any point on the digital twin canvas to view parameters.</p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-glass-border">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
              <Sparkles className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
              <div className="text-[10px] text-slate-400 font-mono leading-relaxed">
                <span className="text-purple-400 font-bold block mb-0.5">CONTEXT ENRICHMENT:</span> Gemini continuously reads bills of materials (BOMs) to automatically dynamically map dependencies.
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Disambiguation and Grounding Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Disambiguation Queue */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                Grounding & Disambiguation Queue
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Human-in-the-loop: Agents halted to request semantic rule clarifications.</p>
            </div>
            <span className="text-xs font-mono bg-amber-400/10 border border-amber-400/20 text-amber-400 px-3 py-1 rounded-full animate-pulse">
              {disambiguationQueue.length} Active Query
            </span>
          </div>

          {disambiguationQueue.length > 0 ? (
            <div className="space-y-4">
              {disambiguationQueue.map((item) => (
                <div key={item.id} className="p-4 bg-slate-900/60 border border-glass-border rounded-2xl space-y-3 relative overflow-hidden group">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-amber-400 font-bold bg-amber-400/10 px-2 py-0.5 rounded flex items-center gap-1">
                      ⚠️ Ambiguity: {item.term}
                    </span>
                    <span className="text-slate-500 font-bold">Agent: {item.agent}</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-normal font-mono bg-white/5 p-2 rounded border border-white/5">
                    {item.context}
                  </p>
                  
                  <div className="text-xs text-slate-200 font-semibold leading-relaxed mt-2">
                    {item.question}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    {item.options.map((opt, oidx) => (
                      <button
                        key={oidx}
                        onClick={() => handleResolve(item.id, opt.value)}
                        className="flex-1 py-2.5 px-4 bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 font-mono text-xs rounded-xl border border-glass-border transition-all duration-200 flex justify-between items-center"
                      >
                        <span>{opt.label}</span>
                        <Check className="w-3.5 h-3.5 shrink-0 opacity-40 hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-slate-600 bg-slate-900/10 border border-dashed border-slate-800 rounded-2xl h-full">
              <CheckCircle className="w-12 h-12 text-emerald-400 opacity-40 mb-2" />
              <p className="text-xs font-mono font-bold text-slate-400">All ambiguity resolved</p>
              <p className="text-[10px] text-slate-500 mt-1">Autonomous swarms running with high-fidelity semantic alignment.</p>
            </div>
          )}
        </div>

        {/* Semantic Memory Glossary */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                Semantic Memory Glossary
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Saved contexts & formal dictionaries.</p>
            </div>
          </div>

          <div className="flex-1 overflow-auto space-y-4 pr-1">
            {memoryGlossary.map((entry, idx) => (
              <div key={idx} className="p-3 bg-slate-900/60 border border-glass-border rounded-xl">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-cyan-400 font-bold">{entry.term}</span>
                  <span className="text-slate-500 bg-white/5 px-2 py-0.5 rounded">{entry.type}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1.5 font-mono leading-normal">
                  {entry.definition}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-glass-border">
            <button className="w-full py-2 bg-slate-900 border border-glass-border hover:border-cyan-400/40 rounded-xl text-xs font-mono text-cyan-400 transition-colors">
              + Define Custom Entity Rule
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
