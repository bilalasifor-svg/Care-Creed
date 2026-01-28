
import React from 'react';
import { Building2 } from 'lucide-react';

interface HeaderProps {
  progress: number;
}

export const Header: React.FC<HeaderProps> = ({ progress }) => {
  return (
    <div className="max-w-7xl mx-auto mb-8">
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-5 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Care Library / Care Creed</h1>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">PROJECT DOCUMENTATION</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Overall Progress</p>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-lg font-bold text-slate-800">{progress}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
