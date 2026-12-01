import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { GitMerge, AlertTriangle, CheckCircle2, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const RootCausePage: React.FC = () => {
  const [clusters, setClusters] = useState<any[]>([]);
  const [selectedCluster, setSelectedCluster] = useState<any>(null);

  useEffect(() => {
    apiClient.getClusters().then(res => {
      setClusters(res);
      if (res.length > 0) setSelectedCluster(res[0]);
    });
  }, []);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-blue-900 to-[#14243A] text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-2 text-xs text-blue-300 font-semibold uppercase tracking-wider mb-1">
          <GitMerge className="w-4 h-4" /> Root-Cause Intelligence Engine
        </div>
        <h2 className="text-2xl font-bold tracking-tight">From Complaints to Causes</h2>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl">
          The core innovation of JanDrishti AI: aggregating dozens of individual citizen complaints into explainable, systemic root-cause hypotheses with verified evidence and recommended preventive actions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cluster List */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider px-1">Identified Systemic Clusters ({clusters.length})</h3>
          {clusters.map((clu) => {
            const isSelected = selectedCluster?.cluster_id === clu.cluster_id;
            return (
              <div
                key={clu.cluster_id}
                onClick={() => setSelectedCluster(clu)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isSelected ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-800'}`}>
                    {clu.cluster_id}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${isSelected ? 'bg-blue-700 text-white' : 'bg-amber-100 text-amber-800'}`}>
                    {clu.related_grievances_count} Grievances
                  </span>
                </div>
                <h4 className="font-bold text-base mb-1">{clu.title}</h4>
                <p className={`text-xs truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>{clu.geographic_concentration}</p>
                <div className={`mt-3 pt-3 border-t flex justify-between items-center text-xs font-medium ${isSelected ? 'border-blue-500 text-blue-100' : 'border-slate-100 text-slate-600'}`}>
                  <span>{clu.department}</span>
                  <span>Confidence: {clu.similarity_confidence}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Cluster Deep Dive */}
        <div className="lg:col-span-2 space-y-6">
          {selectedCluster ? (
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md">{selectedCluster.cluster_id}</span>
                    <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md">Status: {selectedCluster.status}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-2">{selectedCluster.title}</h3>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500 font-medium">Recurrence Frequency</div>
                  <div className="text-sm font-bold text-slate-800">{selectedCluster.recurrence_frequency}</div>
                </div>
              </div>

              {/* Probable Root Cause Hypothesis Card */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-5 rounded-xl space-y-3">
                <div className="flex items-center space-x-2 text-amber-800 font-bold text-sm">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>Probable Root-Cause Hypothesis (Explainable AI)</span>
                </div>
                <p className="text-slate-800 text-base font-medium leading-relaxed pl-7">
                  "{selectedCluster.probable_root_cause}"
                </p>
                <div className="pl-7 flex items-center space-x-4 text-xs text-amber-900 font-medium pt-1">
                  <span>Trend: <strong className="text-slate-900">{selectedCluster.trend_direction}</strong></span>
                  <span>•</span>
                  <span>Confidence: <strong className="text-slate-900">{selectedCluster.confidence_level}</strong></span>
                </div>
              </div>

              {/* Supporting Evidence */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Supporting Observations & Evidence</span>
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  {selectedCluster.evidence.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-slate-700">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alternative Explanations */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                  <HelpCircle className="w-4 h-4 text-blue-600" />
                  <span>Alternative Explanations & Officer Caveats</span>
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  {selectedCluster.alternative_explanations.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-slate-600">
                      <span className="text-amber-600 font-bold">?</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Verification Steps */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <span>Suggested Field Verification Requirements</span>
                </h4>
                <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 space-y-2">
                  {selectedCluster.verification_steps.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start space-x-2 text-sm text-indigo-900 font-medium">
                      <span className="text-indigo-600 font-bold">{idx + 1}.</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-slate-100 rounded-xl text-xs text-slate-600 flex items-center justify-between">
                <span>Responsible Department: <strong className="text-slate-800">{selectedCluster.department}</strong></span>
                <span className="italic">Note: This is a hypothesis requiring departmental validation, not a verified legal finding.</span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
              Select a cluster from the left to view root-cause intelligence.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
