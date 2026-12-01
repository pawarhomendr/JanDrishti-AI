import React from 'react';
import { Bell, ShieldAlert, UserCheck } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-xs">
      <div className="flex items-center space-x-4">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h2>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden md:flex items-center space-x-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full text-xs text-amber-800 font-medium">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <span>Synthetic Data Governance Mode</span>
        </div>

        <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            DC
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-sm font-semibold text-slate-800">Shri R. K. Sharma, IAS</div>
            <div className="text-xs text-slate-500">District Collector & District Magistrate</div>
          </div>
        </div>
      </div>
    </header>
  );
};
