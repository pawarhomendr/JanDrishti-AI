import React from 'react';
import { FileBarChart, Download, FileText, CheckCircle2 } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const reportsList = [
    {
      title: "District Performance & Hotspot Report",
      description: "Comprehensive breakdown of grievance volumes, repeat ratios, and emerging hotspots across all 15 Madhya Pradesh districts.",
      category: "Executive Summary",
      format: "PDF / CSV"
    },
    {
      title: "Line Department Root-Cause Analysis",
      description: "Detailed evaluation of recurring service failures in Water Supply, Electricity, Pension, PDS, and Roads with AI cluster verification.",
      category: "Technical Intelligence",
      format: "PDF / CSV"
    },
    {
      title: "Preventive Intervention Impact Report",
      description: "Pre- vs. post-intervention repeat complaint comparison measuring actual service improvement and response efficiency.",
      category: "Governance Outcomes",
      format: "PDF / CSV"
    },
    {
      title: "Monthly CM Helpline 181 Executive Summary",
      description: "High-level briefing document prepared for the Chief Secretary and District Collectors detailing systemic reforms.",
      category: "Cabinet Briefing",
      format: "PDF"
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-[#14243A] via-slate-800 to-blue-900 text-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center space-x-2 text-xs text-blue-300 font-semibold uppercase tracking-wider mb-1">
          <FileBarChart className="w-4 h-4" /> Reports & Executive Insights Center
        </div>
        <h2 className="text-2xl font-bold tracking-tight">Government Intelligence Reports</h2>
        <p className="text-slate-300 text-sm mt-1 max-w-3xl">
          Generate, preview, and export official executive reports for District Collectors, department secretaries, and the Public Service Management Department.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportsList.map((rep, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-md">{rep.category}</span>
                <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">{rep.format}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-2">{rep.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{rep.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready for Export
              </span>
              <button
                onClick={() => alert(`Generating and downloading ${rep.title}... (CSV/PDF export successful)`)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-2 shadow-xs transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
