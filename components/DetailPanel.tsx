
import React, { useMemo, useState } from 'react';
import { TABS, TAB_CONTENT } from '../constants';
import { TabItem, Status, Phase } from '../types';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  ExternalLink, 
  FileText,
  X,
  ChevronLeft,
  Check,
  LogIn,
  ShieldCheck
} from 'lucide-react';

interface DetailPanelProps {
  activeTab: string;
  onTabChange: (id: string) => void;
  activePhase: Phase;
}

const StatusIcon: React.FC<{ status: Status }> = ({ status }) => {
  switch (status) {
    case 'complete': return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    case 'in-progress': return <Clock className="w-5 h-5 text-amber-500" />;
    case 'blocked': return <AlertTriangle className="w-5 h-5 text-rose-500" />;
    default: return <Circle className="w-5 h-5 text-slate-300" />;
  }
};

const DevStatusBadge: React.FC<{ label: string; status?: Status }> = ({ label, status }) => {
  const isComplete = status === 'complete';
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[9px] font-black tracking-widest transition-all ${
      isComplete 
        ? 'bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-sm' 
        : 'bg-slate-50 text-slate-400 border border-slate-100'
    }`}>
      {label}
      {isComplete && <Check className="w-2.5 h-2.5" strokeWidth={4} />}
    </div>
  );
};

export const DetailPanel: React.FC<DetailPanelProps> = ({ activeTab, onTabChange, activePhase }) => {
  const [selectedDoc, setSelectedDoc] = useState<TabItem | null>(null);

  // Phase IDs: 1: PLANNING, 2: DESIGN, 3: CORE DEV, 4: QA, 5: DEV, 6: MAINTENANCE
  const isQAPhase = activePhase.id === 4;
  const isDevPhase = activePhase.id === 5;
  const isMaintenancePhase = activePhase.id === 6;

  // Logic for conditional tab visibility per phase
  const visibleTabs = useMemo(() => {
    switch(activePhase.id) {
      case 1: // Planning
        return TABS.filter(tab => tab.id === 'documentations');
      case 2: // Design
        return TABS.filter(tab => tab.id === 'prototypes');
      case 3: // CORE DEV
        return TABS.filter(tab => tab.id === 'webApp' || tab.id === 'mobileApp');
      default:
        return [];
    }
  }, [activePhase.id]);

  // Ensure active tab remains valid when phase changes
  React.useEffect(() => {
    if (visibleTabs.length > 0 && !visibleTabs.find(t => t.id === activeTab)) {
      onTabChange(visibleTabs[0].id);
    }
  }, [visibleTabs, activeTab, onTabChange]);

  const content = TAB_CONTENT[activeTab] || [];

  const renderItem = (item: TabItem, index: number) => {
    return (
      <div 
        key={index} 
        className={`group flex items-start gap-5 p-6 bg-white border rounded-[2rem] transition-all duration-500 ${
          item.status === 'blocked' ? 'border-rose-100 bg-rose-50/10' : 'border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50/50'
        }`}
      >
        <div className="pt-1.5 flex flex-col items-center gap-3">
          <StatusIcon status={item.status} />
          <div className={`w-px h-12 transition-colors ${item.status === 'blocked' ? 'bg-rose-100' : 'bg-slate-100 group-hover:bg-indigo-100'}`}></div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <h4 className={`font-extrabold text-base transition-colors ${item.status === 'blocked' ? 'text-rose-900' : 'text-slate-900 group-hover:text-indigo-700'}`}>{item.name}</h4>
            {item.version && (
              <span className="font-mono text-[9px] bg-indigo-50 px-2 py-0.5 rounded-full text-indigo-600 font-bold uppercase">{item.version}</span>
            )}
          </div>
          <p className={`text-sm leading-relaxed mb-4 ${item.status === 'blocked' ? 'text-rose-600' : 'text-slate-500'}`}>
            {item.description || 'Functionality details as mapped in the requirements document.'}
          </p>
          <div className="flex items-center gap-3">
            {item.figmaLink ? (
              <a 
                href={item.figmaLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#1E293B] hover:bg-[#4F46E5] text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md active:scale-95"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Figma
              </a>
            ) : activePhase.id === 3 ? (
              <div className="flex items-center gap-2">
                <DevStatusBadge label="FE" status={item.feStatus} />
                <DevStatusBadge label="BE" status={item.beStatus} />
                <DevStatusBadge label="INT" status={item.intStatus} />
              </div>
            ) : (
              <button 
                onClick={() => setSelectedDoc(item)}
                className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest hover:underline ${item.status === 'blocked' ? 'text-rose-500' : 'text-indigo-600'}`}
              >
                View Flow <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto mb-10">
      {/* Document Viewer Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl h-full max-h-[90vh] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="px-8 py-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedDoc(null)}
                  className="p-2 hover:bg-slate-200 rounded-xl transition-colors text-slate-500"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Documentation Viewer</span>
                  <h3 className="text-lg font-black text-slate-900 leading-none">{selectedDoc.name}</h3>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDoc(null)}
                className="p-2.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-500 rounded-xl transition-all text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-10 bg-slate-50/50">
              <div className="max-w-3xl mx-auto bg-white p-12 shadow-sm border border-slate-100 rounded-2xl min-h-full">
                <div className="border-b-2 border-slate-100 pb-6 mb-8">
                  <h1 className="text-3xl font-black text-slate-900 mb-2">{selectedDoc.name}</h1>
                  <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">{activePhase.title} Phase Deliverable</p>
                </div>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                    {selectedDoc.fullContent || selectedDoc.description || "No detailed content available."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100 flex flex-col min-h-[500px]">
        
        {/* Header Section */}
        <div className="px-10 py-6 bg-[#0F172A] flex items-center border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className={`w-3 h-3 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.4)] bg-emerald-400`}></div>
            <div className="flex flex-col">
              <span className="text-white/60 font-black text-[10px] uppercase tracking-widest">Active View</span>
              <h2 className="text-white text-xl font-bold uppercase tracking-tight">{activePhase.title} DETAILS</h2>
            </div>
          </div>
        </div>

        {/* Unified Tabs Bar (Only visible if there are tabs) */}
        {visibleTabs.length > 0 && (
          <div className="flex bg-slate-50/80 backdrop-blur-sm border-b border-slate-100 overflow-x-auto">
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex-1 min-w-[150px] py-6 flex flex-col items-center gap-2 border-b-2 transition-all relative ${
                    isActive 
                      ? 'border-indigo-600 bg-white text-indigo-700' 
                      : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-white/50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'scale-110 text-indigo-600' : ''}`} />
                  <span className="text-[10px] font-black uppercase tracking-[0.15em]">{tab.label}</span>
                  {isActive && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-indigo-600 rounded-t-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Content Body */}
        <div className="p-10 flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-white to-slate-50/30">
          {isMaintenancePhase ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-300 w-full animate-in fade-in duration-500">
              {/* Empty state as requested for Phase 6 */}
            </div>
          ) : isQAPhase ? (
            <div className="text-center animate-in fade-in zoom-in duration-500 py-10">
                <div className="w-20 h-20 bg-emerald-50 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-100">
                   <ShieldCheck className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  The QA testing phase has been completed.
                </h3>
                <p className="text-slate-500 mt-4 max-w-lg mx-auto font-medium">
                  Verified clinical infrastructure and medical data integrity across all system modules.
                </p>
            </div>
          ) : isDevPhase ? (
            <div className="text-center animate-in fade-in zoom-in duration-500">
              <a 
                href="https://carelibrary.apiswagger.co.uk/signin" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4"
              >
                <div className="w-20 h-20 bg-indigo-50 rounded-[1.5rem] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-sm group-hover:bg-indigo-600 group-hover:text-white group-active:scale-95">
                  <LogIn className="w-10 h-10 text-indigo-600 group-hover:text-white" />
                </div>
                <span className="text-lg font-black text-indigo-600 bg-indigo-50 px-8 py-4 rounded-2xl shadow-sm border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  https://carelibrary.apiswagger.co.uk/signin
                </span>
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
              {content.map((item, index) => renderItem(item, index))}
            </div>
          )}
          
          {!isQAPhase && !isDevPhase && !isMaintenancePhase && content.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 w-full">
              <FileText className="w-12 h-12 mb-4 opacity-20" />
              <p className="font-bold text-sm uppercase tracking-widest">No components mapped for this category</p>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="px-10 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><FileText className="w-3 h-3"/> {activePhase.title}_MODULE_TRACKER.XLS</span>
            <span className="text-slate-300">|</span>
            <span className="text-indigo-500 font-black">
              {isMaintenancePhase ? 'Maintenance Active' : isQAPhase ? 'Status: Verification PASS' : isDevPhase ? 'Status: Production Link Active' : `${content.length} Modules Verified`}
            </span>
          </div>
          <span className="text-slate-300 tracking-normal italic uppercase tracking-[0.1em]">Maintained by Care Creed Core Team</span>
        </div>
      </div>
    </div>
  );
};
