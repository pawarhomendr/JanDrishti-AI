import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { ShieldCheck, CheckCircle2, Clock, AlertCircle, ArrowUpRight, Check, X } from 'lucide-react';

export const ActionsPage: React.FC = () => {
  const [interventions, setInterventions] = useState<any[]>([]);

  useEffect(() => {
    apiClient.getInterventions().then(setInterventions);
  }, []);

  const handleStatusUpdate = (id: string, newStatus: string) => {
    setInterventions(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-emerald-900 to-[#14243A] text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-2 text-xs text-emerald-300 font-semibold uppercase tracking-wider mb-1">
          <ShieldCheck className="w-4 h-4" /> Preventive Action Center
        </div>
        <h2 className="text-2xl font-bold tracking-tight">From Causes to Prevention</h2>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl">
          AI-generated preventive recommendations mapped to root-cause clusters. District Collectors and department officers can review, approve, modify, or reject interventions.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-base font-bold text-slate-800">Pending & Active Preventive Recommendations ({interventions.length})</h3>
          <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-3 py-1 rounded-full">Manual Officer Sign-Off Required</span>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {interventions.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md">{item.id}</span>
                  <span className="text-xs font-bold bg-indigo-100 text-indigo-800 px-2.5 py-1 rounded-md">Cluster: {item.cluster_id}</span>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                    item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    item.status === 'Approved' ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-500 font-medium">Priority:</span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                    item.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.priority}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Identified Problem</span>
                  <p className="text-sm font-medium text-slate-800">{item.problem}</p>
                </div>
                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200 space-y-1">
                  <span className="text-xs font-semibold text-blue-800 uppercase tracking-wider block">Suggested Preventive Action</span>
                  <p className="text-sm font-bold text-blue-900">{item.suggested_intervention}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block font-medium">Responsible Department</span>
                  <strong className="text-slate-800 mt-0.5 block">{item.responsible_department}</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block font-medium">Expected Outcome</span>
                  <strong className="text-emerald-700 mt-0.5 block">{item.expected_outcome}</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block font-medium">Suggested Timeline</span>
                  <strong className="text-slate-800 mt-0.5 block">{item.suggested_timeline}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-between items-center pt-2 border-t border-slate-100 gap-3">
                <div className="text-xs text-slate-500">
                  Verification Method: <strong className="text-slate-800">{item.verification_method}</strong>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleStatusUpdate(item.id, 'Approved')}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 shadow-xs transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve Action</span>
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(item.id, 'In Progress')}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 shadow-xs transition-colors"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Mark In Progress</span>
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(item.id, 'Completed')}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 shadow-xs transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Mark Completed</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
