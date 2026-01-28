
import React, { useState, useMemo } from 'react';
import { PHASES } from './constants';
import { Header } from './components/Header';
import { PhaseGrid } from './components/PhaseGrid';
import { DetailPanel } from './components/DetailPanel';
import { AIChat } from './components/AIChat';
import { Bot } from 'lucide-react';

export default function App() {
  const [activePhaseId, setActivePhaseId] = useState(1);
  const [activeTab, setActiveTab] = useState('prototypes');
  const [isOpenChat, setIsOpenChat] = useState(false);

  const activePhase = useMemo(() => 
    PHASES.find(p => p.id === activePhaseId) || PHASES[0], 
    [activePhaseId]
  );

  const overallProgress = useMemo(() => {
    const total = PHASES.reduce((acc, p) => acc + p.progress, 0);
    return Math.round(total / PHASES.length);
  }, []);

  const StartIcon = PHASES[0].icon;

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900 pb-20">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-3xl"></div>
        <div className="absolute top-[20%] -right-20 w-[400px] h-[400px] bg-cyan-100/20 rounded-full blur-3xl"></div>
      </div>

      <main className="p-4 md:p-8 max-w-[1600px] mx-auto">
        <Header progress={overallProgress} />
        
        <div className="relative mb-12">
          <div className="flex items-center gap-3 mb-6 ml-2">
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Project Lifecycle</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          <PhaseGrid 
            phases={PHASES} 
            activePhaseId={activePhaseId} 
            onSelectPhase={setActivePhaseId} 
          />
        </div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-6 ml-2">
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Component Explorer</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          <DetailPanel 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
            activePhase={activePhase} 
          />
        </div>
      </main>

      <AIChat isOpen={isOpenChat} setIsOpen={setIsOpenChat} />

      {/* Footer Navigation (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-around z-40">
        <button onClick={() => setActivePhaseId(1)} className="p-2 text-indigo-600">
          <StartIcon className="w-6 h-6" />
        </button>
        <button onClick={() => setIsOpenChat(true)} className="p-2 text-slate-400">
          <Bot className="w-6 h-6" />
        </button>
      </nav>
    </div>
  );
}
