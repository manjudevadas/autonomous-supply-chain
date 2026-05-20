import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Database, Network, Brain, Shield, Factory, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Database, label: 'Pi Unify', path: '/unify' },
  { icon: Network, label: 'Pi Semantic', path: '/semantic' },
  { icon: Brain, label: 'Pi Decisions', path: '/decisions' },
  { icon: Shield, label: 'Pi Shield', path: '/shield' },
  { icon: Factory, label: 'Living Factory', path: '/factory' },
];

export const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen glass-panel border-r border-glass-border flex flex-col p-4 shrink-0">
      <div className="mb-8 px-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30 animate-pulse">
          <Bot className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
            Pi OS
          </h1>
          <span className="text-[10px] tracking-widest text-slate-500 block uppercase font-mono -mt-1 font-bold">
            Autonomous OS
          </span>
        </div>
      </div>
      
      <nav className="space-y-1.5 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative group",
                "hover:bg-white/5",
                isActive 
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                  : "text-slate-400 hover:text-slate-200"
              )
            }
          >
            <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-semibold text-sm tracking-wide">{item.label}</span>
            <div className="absolute left-0 top-1/4 bottom-1/4 w-1 rounded-r-md bg-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-40" />
          </NavLink>
        ))}
      </nav>

      <div className="pt-4 border-t border-glass-border">
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-900/40 border border-glass-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px]">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-bold text-xs text-cyan-400">
              P7
            </div>
          </div>
          <div className="text-xs">
            <div className="font-semibold text-slate-200">Lead Curator</div>
            <div className="text-[10px] text-slate-500 font-mono">curator@pluto7.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};
