"use client";
import React from 'react';
import { ShieldAlert, AlertTriangle, TrendingDown, Activity, PackageX } from 'lucide-react';

export default function TechDebtPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="pb-4 border-b border-neutral-800/50">
        <h1 className="text-3xl font-bold text-white tracking-tight">Technical Debt Analysis</h1>
        <p className="text-neutral-400 mt-1 text-sm">Actionable insights into code complexity, churn, and vulnerable dependencies.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
            <div className="bg-neutral-900/40 rounded-2xl border border-neutral-800/50 p-6">
                <div className="flex items-center gap-3 mb-6">
                    <ShieldAlert className="text-amber-500" size={24} />
                    <h2 className="text-xl font-bold text-white">Top Technical Debt Contributors</h2>
                </div>
                
                <div className="space-y-4">
                    {[
                        { file: 'src/core/auth.py', issue: 'High Cyclomatic Complexity (42)', metric: '24.5 hrs debt', risk: 'High' },
                        { file: 'src/services/payment.ts', issue: 'High Churn + Low Coverage (20%)', metric: '18.2 hrs debt', risk: 'Critical' },
                        { file: 'src/utils/helpers.js', issue: 'God Object (1200 LOC)', metric: '12.0 hrs debt', risk: 'Moderate' }
                    ].map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-neutral-950/50 border border-neutral-800/50 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-amber-500/30 transition-colors">
                            <div>
                                <div className="font-mono text-sm text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded inline-block mb-2">{item.file}</div>
                                <div className="text-sm text-neutral-300">{item.issue}</div>
                            </div>
                            <div className="flex items-center gap-4 text-right">
                                <div>
                                    <div className="text-xs text-neutral-500">Estimated Effort</div>
                                    <div className="text-sm font-bold text-white">{item.metric}</div>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
                                    item.risk === 'Critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                    item.risk === 'High' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                    'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                }`}>
                                    {item.risk} Risk
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        
        <div className="space-y-6">
            <div className="bg-neutral-900/40 rounded-2xl border border-neutral-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <PackageX className="text-red-400" size={20} />
                    Vulnerable Dependencies
                </h3>
                <ul className="space-y-3">
                    <li className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                        <div className="flex justify-between items-start">
                            <span className="font-medium text-red-400">axios</span>
                            <span className="text-xs text-red-500 font-mono">v0.21.1</span>
                        </div>
                        <p className="text-xs text-red-400/80 mt-1">CVE-2023-45857: SSRF vulnerability.</p>
                        <div className="mt-2 text-xs text-emerald-400">Fix: Upgrade to v1.6.0</div>
                    </li>
                    <li className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                        <div className="flex justify-between items-start">
                            <span className="font-medium text-amber-400">requests</span>
                            <span className="text-xs text-amber-500 font-mono">v2.25.0</span>
                        </div>
                        <p className="text-xs text-amber-400/80 mt-1">Outdated dependency (3 major versions behind).</p>
                    </li>
                </ul>
            </div>
            
            <div className="bg-neutral-900/40 rounded-2xl border border-neutral-800/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Debt Metrics</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
                        <div className="flex items-center gap-2 text-neutral-400 text-sm">
                            <AlertTriangle size={16} /> Code Smells
                        </div>
                        <div className="font-bold text-white">124</div>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
                        <div className="flex items-center gap-2 text-neutral-400 text-sm">
                            <TrendingDown size={16} /> Duplication
                        </div>
                        <div className="font-bold text-white">4.2%</div>
                    </div>
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 text-neutral-400 text-sm">
                            <Activity size={16} /> Complexity Score
                        </div>
                        <div className="font-bold text-white">8.4</div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
