
import React from 'react';
import { Phase } from '../types';

interface PhaseGridProps {
  phases: Phase[];
  activePhaseId: number;
  onSelectPhase: (id: number) => void;
}

export const PhaseGrid: React.FC<PhaseGridProps> = ({ phases, activePhaseId, onSelectPhase }) => {
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      {phases.map((phase) => {
        const Icon = phase.icon;
        const isActive = activePhaseId === phase.id;
        
        return (
          <button
            key={phase.id}
            onClick={() => onSelectPhase(phase.id)}
            className={`group relative text-left rounded-[2rem] p-6 transition-all duration-300 border-2 overflow-hidden ${
              isActive
                ? `bg-gradient-to-br ${phase.bgGradient} border-${phase.color}-400/50 shadow-2xl scale-[1.02] z-10`
                : 'bg-slate-800 border-transparent hover:bg-slate-700/80 hover:scale-105 shadow-lg'
            }`}
            style={{ minHeight: '290px' }}
          >
            {/* Background Accent */}
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-20 ${phase.iconBg}`} />

            {/* Icon & ID */}
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 ${phase.iconBg} rounded-[1.25rem] flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <span className="text-white/20 font-black text-2xl italic">0{phase.id}</span>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              {phase.status === 'In Progress' ? (
                <span className="inline-flex items-center gap-1.5 bg-cyan-400/10 text-cyan-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-cyan-400/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  Active
                </span>
              ) : phase.status === 'Complete' ? (
                <span className="inline-flex items-center gap-1.5 bg-emerald-400/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-emerald-400/20">
                  Done
                </span>
              ) : phase.status === 'Pending' ? (
                <span className="inline-flex items-center gap-1.5 bg-amber-400/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-amber-400/20">
                  Pending
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 bg-slate-700 text-slate-400 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  Locked
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="text-white font-black text-lg tracking-tight mb-4 group-hover:translate-x-1 transition-transform">
              {phase.title}
            </h3>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-end mb-1.5">
                <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Progress</span>
                <span className="text-xs font-bold text-white/90">{phase.progress}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full ${phase.iconBg} transition-all duration-1000 ease-out`}
                  style={{ width: `${phase.progress}%` }}
                />
              </div>
            </div>

            {/* Milestone Footer */}
            <div className={`mt-auto pt-4 border-t border-white/5`}>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 mb-1">Critical Path</p>
              <p className="text-[11px] font-bold text-white/80 line-clamp-1">{phase.milestone}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
