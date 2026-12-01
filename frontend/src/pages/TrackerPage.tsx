import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { Activity, TrendingDown, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';

export const TrackerPage: React.FC = () => {
  const [interventions, setInterventions] = useState<any[]>([]);

  useEffect(() => {
    apiClient.getInterventions().then(setInterventions);
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-[#14243A] to-indigo-900 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-2 text-xs text-indigo-300 font-semibold uppercase tracking-wider mb-1">
          <Activity className="w-4 h-4" /> Intervention Tracker & Outcome Measurement
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Measuring Preventive Governance Impact</h2>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl">
          Track intervention implementation progress and measure the actual percentage reduction in repeat grievances following preventive fixes.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-800 px-1">Active Intervention Outcomes</h3>

        <div className="grid grid-cols-1 gap-5">
          {interventions.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md">{item.id}</span>
                  <span className="text-sm font-extrabold text-slate-900">{item.problem}</span>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  item.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                  item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {item.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Action Owner</span>
                  <p className="text-sm font-bold text-slate-800">{item.responsible_department}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Timeline</span>
                  <p className="text-sm font-medium text-slate-800">Start: {item.start_date} | Target: {item.target_date}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Completion Date</span>
                  <p className="text-sm font-bold text-slate-800">{item.completion_date || 'Pending (In Progress)'}</p>
                </div>
              </div>

              {/* Before vs After Impact Metric */}
              <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-4 rounded-xl border border-emerald-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-0.5">Repeat Grievance Impact Metric</div>
                  <p className="text-xs text-slate-600">Comparing repeat complaint frequency before vs. 30 days after intervention</p>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <span className="text-xs text-slate-500 block font-medium">Before Intervention</span>
                    <span className="text-lg font-extrabold text-red-600">{item.repeat_rate_before}%</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400" />
                  <div className="text-center">
                    <span className="text-xs text-slate-500 block font-medium">After Intervention</span>
                    <span className="text-lg font-extrabold text-emerald-600">{item.repeat_rate_after !== null ? `${item.repeat_rate_after}%` : 'Pending'}</span>
                  </div>
                  {item.repeat_rate_after !== null && (
                    <div className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 shadow-xs">
                      <TrendingDown className="w-4 h-4" />
                      <span>{Math.round(item.repeat_rate_before - item.repeat_rate_after)}% Drop</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
