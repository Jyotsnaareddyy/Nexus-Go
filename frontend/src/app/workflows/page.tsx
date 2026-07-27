"use client";
import React from 'react';
import { Activity, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', success: 40, failed: 4 },
  { name: 'Tue', success: 30, failed: 13 },
  { name: 'Wed', success: 20, failed: 8 },
  { name: 'Thu', success: 27, failed: 9 },
  { name: 'Fri', success: 18, failed: 8 },
  { name: 'Sat', success: 23, failed: 3 },
  { name: 'Sun', success: 34, failed: 4 },
];

export default function WorkflowsPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="pb-4 border-b border-neutral-800/50">
        <h1 className="text-3xl font-bold text-white tracking-tight">CI/CD Pipelines</h1>
        <p className="text-neutral-400 mt-1 text-sm">Deployment health and workflow telemetry.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Build Success Rate (Last 7 Days)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFailed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis dataKey="name" stroke="#525252" tick={{fill: '#737373', fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="#525252" tick={{fill: '#737373', fontSize: 12}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#171717', borderColor: '#262626', borderRadius: '8px' }}
                  itemStyle={{ color: '#e5e5e5' }}
                />
                <Area type="monotone" dataKey="success" stroke="#10b981" fillOpacity={1} fill="url(#colorSuccess)" strokeWidth={2} />
                <Area type="monotone" dataKey="failed" stroke="#ef4444" fillOpacity={1} fill="url(#colorFailed)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white mb-2">Latest Runs</h2>
          {[
            { name: 'Production Deploy', branch: 'main', status: 'success', time: '10m ago' },
            { name: 'Unit Tests', branch: 'feature/auth', status: 'failed', time: '1h ago' },
            { name: 'E2E Cypress', branch: 'main', status: 'success', time: '3h ago' },
            { name: 'Lint & Build', branch: 'fix/navbar', status: 'running', time: 'Just now' },
          ].map((run, i) => (
            <div key={i} className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/50 flex items-start gap-3 hover:bg-neutral-900 transition-colors cursor-pointer group">
              {run.status === 'success' && <CheckCircle2 className="text-emerald-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" size={18} />}
              {run.status === 'failed' && <XCircle className="text-red-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" size={18} />}
              {run.status === 'running' && <Activity className="text-blue-500 mt-0.5 flex-shrink-0 animate-pulse group-hover:scale-110 transition-transform" size={18} />}
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-200">{run.name}</div>
                <div className="text-xs text-neutral-500 mt-1 font-mono">{run.branch}</div>
              </div>
              <div className="text-xs text-neutral-500 flex items-center gap-1">
                <Clock size={12} /> {run.time}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
