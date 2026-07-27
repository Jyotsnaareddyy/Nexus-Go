import React from 'react';
import { GitPullRequest, CircleDot, Clock, Merge } from 'lucide-react';

export default function IssuesPage() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="pb-4 border-b border-neutral-800/50">
        <h1 className="text-3xl font-bold text-white tracking-tight">Issues & Pull Requests</h1>
        <p className="text-neutral-400 mt-1 text-sm">Real-time velocity and resolution analytics.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Open PRs', value: '14', icon: GitPullRequest, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Open Issues', value: '28', icon: CircleDot, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Avg Merge Time', value: '2.4d', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Merge Rate', value: '89%', icon: Merge, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map(stat => (
          <div key={stat.label} className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-800/50 flex items-center gap-4 hover:border-neutral-700 transition-colors cursor-pointer group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-sm font-medium text-neutral-400">{stat.label}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-neutral-900/40 rounded-2xl border border-neutral-800/50 p-6 overflow-hidden">
        <h2 className="text-lg font-semibold text-white mb-6">Recent Pull Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-sm text-neutral-500">
                <th className="pb-3 font-medium">Title</th>
                <th className="pb-3 font-medium">Author</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Created</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { title: 'Refactor Auth Middleware', author: 'johndoe', status: 'Open', date: '2 hours ago', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
                { title: 'Fix memory leak in scanner', author: 'janedoe', status: 'Merged', date: '1 day ago', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
                { title: 'Update Next.js 15', author: 'bot', status: 'Draft', date: '3 days ago', color: 'text-neutral-400 bg-neutral-500/10 border-neutral-500/20' },
              ].map((pr, i) => (
                <tr key={i} className="border-b border-neutral-800/50 hover:bg-neutral-900/50 transition-colors">
                  <td className="py-4 font-medium text-neutral-200">{pr.title}</td>
                  <td className="py-4 text-neutral-400">{pr.author}</td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${pr.color}`}>{pr.status}</span>
                  </td>
                  <td className="py-4 text-neutral-500">{pr.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
