import React from 'react';
import { LayoutDashboard, FileSearch, GitMerge, MapPin, ShieldCheck, Activity, MessageSquareText, FileBarChart } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Executive Intelligence', icon: LayoutDashboard },
    { id: 'explorer', label: 'Grievance Explorer', icon: FileSearch },
    { id: 'rootcause', label: 'Root Cause Intelligence', icon: GitMerge },
    { id: 'geo', label: 'Geographic Intelligence', icon: MapPin },
    { id: 'actions', label: 'Preventive Action Center', icon: ShieldCheck },
    { id: 'tracker', label: 'Intervention Tracker', icon: Activity },
    { id: 'assistant', label: 'AI Governance Assistant', icon: MessageSquareText },
    { id: 'reports', label: 'Reports & Insights', icon: FileBarChart },
  ];

  return (
    <aside className="w-64 bg-[#14243A] text-slate-300 flex flex-col shadow-xl">
      <div className="p-5 border-b border-slate-700/60">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg font-bold text-xl tracking-wider">JD</div>
          <div>
            <h1 className="text-white font-bold text-lg tracking-tight">JanDrishti AI</h1>
            <p className="text-xs text-blue-400 font-medium">Preventive Governance MP</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 bg-blue-950/40 text-[11px] text-blue-300 border-b border-slate-800 flex items-center justify-between">
        <span className="font-semibold uppercase tracking-wider">CM Helpline 181 Intelligence</span>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-400 bg-[#0f1b2d]">
        <div className="font-semibold text-slate-300 mb-1">Synthetic Demo Mode</div>
        <p className="text-[11px] text-slate-400">Government of Madhya Pradesh Public Service Management Dept.</p>
      </div>
    </aside>
  );
};
