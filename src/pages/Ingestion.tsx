import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, Loader2 } from 'lucide-react';

export const Ingestion = () => {
  const [files, setFiles] = useState([
    { name: 'invoice_8492.pdf', size: '2.4 MB', status: 'processing' },
    { name: 'shipping_manifest_v2.edi', size: '1.1 MB', status: 'uploaded' },
    { name: 'q4_report.csv', size: '4.8 MB', status: 'uploaded' },
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Data Ingestion</h2>
        <p className="text-slate-400 mt-2">Upload raw files to specific GCS buckets for processing.</p>
      </div>

      <div className="glass-panel border-2 border-dashed border-slate-700 rounded-3xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 transition-colors group">
        <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Drag & Drop files here</h3>
        <p className="text-slate-500 max-w-sm">Support for PDF, EDI, CSV, and JSON. Files are automatically encrypted and stored in the raw-ingest bucket.</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            gs://acme-raw-ingest
        </h3>
        <div className="glass-panel rounded-xl overflow-hidden">
            {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between p-4 border-b border-glass-border last:border-0 hover:bg-white/5">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                            <div className="font-medium">{file.name}</div>
                            <div className="text-xs text-slate-500">{file.size}</div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {file.status === 'processing' ? (
                            <span className="flex items-center gap-2 text-xs text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full">
                                <Loader2 className="w-3 h-3 animate-spin" /> Processing
                            </span>
                        ) : (
                            <span className="flex items-center gap-2 text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                                <CheckCircle className="w-3 h-3" /> Uploaded
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};
