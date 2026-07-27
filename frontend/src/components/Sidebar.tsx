"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Network, 
  GitPullRequest, 
  Activity, 
  ShieldAlert,
  Bot
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Architecture', href: '/architecture', icon: Network },
  { name: 'Issues & PRs', href: '/issues', icon: GitPullRequest },
  { name: 'CI/CD Pipelines', href: '/workflows', icon: Activity },
  { name: 'Tech Debt', href: '/debt', icon: ShieldAlert },
  { name: 'AI Consultant', href: '/ai', icon: Bot },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 flex-shrink-0 h-screen bg-neutral-950 border-r border-neutral-800 flex flex-col fixed left-0 top-0 z-40 shadow-xl">
      <div className="p-6">
        <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-sm flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
            <span className="text-indigo-400">IQ</span>
          </div>
          Nexus Go
        </h1>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <p className="px-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4 mt-2">Core Engines</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-inner' 
                  : 'text-neutral-400 hover:bg-neutral-900 hover:text-neutral-200 border border-transparent'
              }`}
            >
              <Icon size={18} className={`transition-colors ${isActive ? 'text-indigo-400' : 'text-neutral-500 group-hover:text-neutral-300'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-neutral-800/50 bg-neutral-950/50">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-colors cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/30 transition-colors">
            <span className="text-blue-400 text-xs font-bold">DV</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-neutral-200 truncate">Developer</p>
            <p className="text-xs text-neutral-500 truncate">Acme Corp</p>
          </div>
        </div>
      </div>
    </div>
  );
}
