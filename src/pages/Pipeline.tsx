import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Settings, CheckCircle, Database } from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  { id: 1, label: 'Ingest', icon: FileText, status: 'complete' },
  { id: 2, label: 'Schema Gen', icon: Settings, status: 'processing' },
  { id: 3, label: 'Map', icon: ArrowRight, status: 'pending' },
  { id: 4, label: 'Load', icon: Database, status: 'pending' },
];

export const Pipeline = () => {
  return (
    <div className="space-y-8">
       <div>
        <h2 className="text-3xl font-bold tracking-tight">Pipeline Visualization</h2>
        <p className="text-slate-400 mt-2">Real-time view of data transformation flows.</p>
      </div>

      <div className="glass-panel p-12 rounded-3xl min-h-[400px] flex items-center justify-center relative overflow-hidden">
        {/* Connection Line */}
        <div className="absolute left-20 right-20 h-1 bg-slate-800 top-1/2 -translate-y-1/2 z-0"></div>
        
        <div className="flex items-center justify-between w-full max-w-4xl z-10 relative">
            {steps.map((step, i) => (
                <div key={step.id} className="flex flex-col items-center gap-4">
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className={cn(
                            "w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-xl",
                            step.status === 'complete' ? "bg-[#0f172a] border-green-500 text-green-500 shadow-green-500/20" :
                            step.status === 'processing' ? "bg-[#0f172a] border-blue-500 text-blue-500 shadow-blue-500/20 animate-pulse" :
                            "bg-slate-900 border-slate-700 text-slate-600"
                        )}
                    >
                        <step.icon className="w-6 h-6" />
                    </motion.div>
                    <div className="text-center">
                        <div className={cn(
                            "font-medium",
                            step.status === 'complete' ? "text-green-400" :
                            step.status === 'processing' ? "text-blue-400" : "text-slate-600"
                        )}>{step.label}</div>
                        <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">{step.status}</div>
                    </div>
                </div>
            ))}
        </div>
      </div>
      
      <div className="glass-panel p-6 rounded-xl font-mono text-sm text-slate-400 h-48 overflow-auto">
        <div className="text-green-400 mb-1">[10:42:01] File received: invoice_8492.pdf</div>
        <div className="text-green-400 mb-1">[10:42:02] Virus scan passed.</div>
        <div className="text-blue-400 mb-1">[10:42:05] Generating schema from unstructured content...</div>
        <div className="mb-1 opacity-50">[10:42:06] Analyzing document structure...</div>
      </div>
    </div>
  );
};
