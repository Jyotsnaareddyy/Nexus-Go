import React from 'react';
import ArchitectureGraph from '@/components/ArchitectureGraph';

export default function ArchitecturePage() {
  return (
    <div className="space-y-6 h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex justify-between items-end pb-4 border-b border-neutral-800/50">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Architecture Intelligence</h1>
          <p className="text-neutral-400 mt-1 text-sm">Interactive visualization of dependencies and module coupling.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800 transition-colors">
                Recalculate Layout
            </button>
            <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-colors">
                Export Graph
            </button>
        </div>
      </header>
      
      <div className="flex-1 min-h-[600px] w-full rounded-2xl overflow-hidden border border-neutral-800/50 shadow-2xl relative bg-neutral-950/50 backdrop-blur-sm">
        <ArchitectureGraph repoId={1} />
        
        {/* Node context sidebar overlay */}
        <div className="absolute right-4 top-4 bottom-4 w-72 bg-neutral-900/90 backdrop-blur-md border border-neutral-800 rounded-xl p-5 shadow-2xl transform translate-x-0 transition-transform flex flex-col">
            <h3 className="text-lg font-semibold text-white border-b border-neutral-800 pb-3 mb-4">Module Insights</h3>
            <div className="space-y-4 flex-1 overflow-y-auto">
                <div>
                    <div className="text-xs text-neutral-500 font-medium uppercase mb-1">Selected File</div>
                    <div className="font-mono text-sm text-indigo-400 bg-indigo-500/10 p-2 rounded border border-indigo-500/20">core/auth.py</div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-neutral-950/50 p-3 rounded-lg border border-neutral-800">
                        <div className="text-xs text-neutral-500">Inbound Deps</div>
                        <div className="text-xl font-bold text-white mt-1">11</div>
                    </div>
                    <div className="bg-neutral-950/50 p-3 rounded-lg border border-neutral-800">
                        <div className="text-xs text-neutral-500">Outbound</div>
                        <div className="text-xl font-bold text-white mt-1">2</div>
                    </div>
                </div>
                
                <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <div className="text-xs font-semibold text-amber-500 uppercase flex items-center gap-2">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                        High Coupling Risk
                    </div>
                    <p className="text-xs text-amber-400/80 mt-1.5 leading-relaxed">
                        This module is heavily depended upon. Changes here will ripple across 11 other files.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
