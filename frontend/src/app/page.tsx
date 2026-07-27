import React from 'react';

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header className="flex justify-between items-center pb-6 border-b border-neutral-800/50">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-sm">
              Nexus Go
            </h1>
            <p className="text-neutral-400 mt-2 text-sm font-medium">Engineering Intelligence Platform</p>
          </div>
          <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 transition-all rounded-lg font-medium shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] transform hover:-translate-y-0.5">
            Connect Repository
          </button>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 backdrop-blur-md hover:border-indigo-500/40 transition-colors group">
            <h3 className="text-neutral-400 text-sm font-medium mb-1 group-hover:text-neutral-300 transition-colors">Engineering Score</h3>
            <div className="text-5xl font-bold text-white tracking-tight">87</div>
            <div className="mt-5 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 w-[87%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            </div>
          </div>
          
          <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 backdrop-blur-md hover:border-amber-500/40 transition-colors group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full -z-10 group-hover:bg-amber-500/10 transition-colors"></div>
            <div className="flex justify-between items-start mb-1">
              <h3 className="text-neutral-400 text-sm font-medium group-hover:text-neutral-300 transition-colors">Technical Debt</h3>
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">Moderate</span>
            </div>
            <div className="text-4xl font-bold text-white tracking-tight mt-1">24.5<span className="text-xl text-neutral-500 font-medium"> hrs</span></div>
            <p className="text-sm text-neutral-400 mt-3 font-medium">Top Risk: <span className="text-amber-400">core/auth.py</span></p>
          </div>
          
          <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 backdrop-blur-md hover:border-red-500/40 transition-colors group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-bl-full -z-10 group-hover:bg-red-500/10 transition-colors"></div>
            <h3 className="text-neutral-400 text-sm font-medium mb-1 group-hover:text-neutral-300 transition-colors">Release Risk</h3>
            <div className="text-5xl font-bold text-white tracking-tight">35<span className="text-2xl text-neutral-600 font-medium">%</span></div>
            <p className="text-sm text-red-400 mt-3 font-medium flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              Stable for upcoming release
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="p-7 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 backdrop-blur-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-neutral-100 flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                AI Consultant
              </h2>
              <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded animate-pulse border border-blue-500/20">Online</span>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-neutral-950/50 border border-neutral-800/50">
                <div className="flex gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-400"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    Based on semantic search, I noticed high file churn in <span className="text-amber-400 font-mono text-xs bg-amber-400/10 px-1 rounded">core/auth.py</span>. I recommend decoupling this logic using the Dependency Inversion Principle to reduce technical debt.
                  </p>
                </div>
                <div className="pl-9 mt-3">
                  <div className="text-xs text-neutral-500 mb-1.5 font-medium">Context Used (Vector Search):</div>
                  <div className="bg-neutral-900 rounded p-2 border border-neutral-800/50 font-mono text-xs text-neutral-400 line-clamp-2">
                    def verify_token(token: str): ...
                    # High coupling detected here across 11 endpoints
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ask the AI about your architecture..." 
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all placeholder-neutral-600"
                />
                <button className="absolute right-2 top-1.5 p-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
          </div>

          <div className="p-7 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 backdrop-blur-md">
            <h2 className="text-lg font-semibold mb-5 text-neutral-100 flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-400"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
              Recent Scans
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-4 bg-neutral-950/50 rounded-xl border border-neutral-800/50 hover:bg-neutral-900 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 border border-yellow-500/30 flex items-center justify-center text-yellow-500 font-bold text-sm">
                    JS
                  </div>
                  <div>
                    <div className="font-medium text-neutral-200">frontend-dashboard</div>
                    <div className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Complete • 2 mins ago
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-neutral-300">12,450 LOC</div>
                  <div className="text-xs text-emerald-400 mt-0.5">Healthy</div>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-neutral-950/50 rounded-xl border border-neutral-800/50 hover:bg-neutral-900 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400/20 to-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 font-bold text-sm">
                    PY
                  </div>
                  <div>
                    <div className="font-medium text-neutral-200">payment-gateway</div>
                    <div className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div> Scanning...
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-neutral-300">Analyzing</div>
                  <div className="text-xs text-blue-400 mt-0.5">Processing AST</div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
