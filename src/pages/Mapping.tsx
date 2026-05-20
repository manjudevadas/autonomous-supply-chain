import React from 'react';
import { ArrowLeftRight, Check, AlertTriangle } from 'lucide-react';

export const Mapping = () => {
  return (
    <div className="space-y-6 h-[calc(100vh-140px)] flex flex-col">
       <div className="flex items-center justify-between">
        <div>
            <h2 className="text-3xl font-bold tracking-tight">Schema Mapping</h2>
            <p className="text-slate-400 mt-2">Map source fields to target schema definitions.</p>
        </div>
        <div className="flex gap-4">
             <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors flex items-center gap-2">
                <Check className="w-4 h-4" /> Validate Mapping
             </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-3 gap-8">
        {/* Source */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col">
            <h3 className="font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span> Source (EDI 850)
            </h3>
            <div className="font-mono text-sm space-y-2 text-slate-400 overflow-auto">
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer">PO_Number: "45000123"</div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer bg-blue-500/10 text-blue-300 border border-blue-500/20">Vendor_ID: "V-9928"</div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer">Date: "2024-01-15"</div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer">Line_Items: [...]</div>
            </div>
        </div>

        {/* Center / Connections */}
        <div className="flex flex-col items-center justify-center text-slate-600">
            <ArrowLeftRight className="w-8 h-8 opacity-20" />
        </div>

        {/* Target */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col">
            <h3 className="font-semibold text-slate-300 mb-4 flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-purple-400"></span> Target (SAP XML)
            </h3>
            <div className="font-mono text-sm space-y-2 text-slate-400 overflow-auto">
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer border border-transparent">Header.PurchaseOrderID</div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer bg-purple-500/10 text-purple-300 border border-purple-500/20 flex justify-between items-center">
                    Supplier.ID 
                    <AlertTriangle className="w-3 h-3 text-yellow-500" />
                </div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer">Header.CreationDate</div>
                <div className="p-2 hover:bg-white/5 rounded cursor-pointer">Items.List</div>
            </div>
        </div>
      </div>

      <div className="glass-panel p-4 rounded-xl border-l-4 border-yellow-500 flex items-start gap-4">
        <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
        <div>
            <h4 className="font-medium text-yellow-500">Potential Type Mismatch Detected</h4>
            <p className="text-sm text-slate-400 mt-1">Source field <code>Vendor_ID</code> (String) is being mapped to <code>Supplier.ID</code> (Integer). Transformation rule applied: <code>parseInt()</code>.</p>
        </div>
      </div>
    </div>
  );
};
