import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { TrendingUp, Users, GitMerge, ShieldCheck, Activity, AlertTriangle, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export const DashboardPage: React.FC = () => {
  const [kpis, setKpis] = useState<any>(null);
  const [clusters, setClusters] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient.getKPIs()
      .then(setKpis)
      .catch(err => setError(err.message));
    apiClient.getClusters()
      .then(setClusters)
      .catch(() => {});
  }, []);

  const timeSeriesData = [
    { month: 'Jul', grievances: 420, repeat: 140 },
    { month: 'Aug', grievances: 480, repeat: 165 },
    { month: 'Sep', grievances: 530, repeat: 190 },
    { month: 'Oct', grievances: 610, repeat: 210 },
    { month: 'Nov', grievances: 550, repeat: 175 },
    { month: 'Dec (Proj)', grievances: 490, repeat: 130 },
  ];

  const deptData = [
    { name: 'Water Supply', value: 142 },
    { name: 'Electricity', value: 118 },
    { name: 'Pension', value: 95 },
    { name: 'Roads', value: 88 },
    { name: 'Sanitation', value: 67 },
    { name: 'Others', value: 40 },
  ];

  const COLORS = ['#2563EB', '#14243A', '#D97706', '#16A34A', '#9333EA', '#64748B'];

  if (error) {
    return (
      <div className="p-8 bg-red-50 border border-red-200 rounded-2xl text-center space-y-3">
        <AlertCircle className="w-10 h-10 text-red-600 mx-auto" />
        <h3 className="text-lg font-bold text-red-900">API Connection Unavailable</h3>
        <p className="text-sm text-red-700 max-w-md mx-auto">{error}</p>
        <p className="text-xs text-slate-500">Please ensure the FastAPI backend is running and `VITE_API_BASE_URL` is correctly configured.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#14243A] via-[#1e3a5f] to-[#2563EB] rounded-2xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-block bg-blue-500/30 text-blue-200 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider mb-2">
            CM Helpline 181 Synthetic Demonstration
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">From Complaints to Causes. From Causes to Prevention.</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            AI-powered governance intelligence platform identifying recurring public grievance patterns, uncovering root causes, and tracking preventive interventions across Madhya Pradesh.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-5 py-4 rounded-xl border border-white/20 text-right min-w-[200px]">
          <div className="text-xs text-blue-200 font-medium">Active Intelligence Model</div>
          <div className="text-lg font-bold text-white">DBSCAN + TF-IDF v2.4</div>
          <div className="text-[11px] text-emerald-400 font-semibold mt-1 flex items-center justify-end gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Synthetic Demo Data (550 Records)
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Analyzed</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{kpis?.total_analyzed || '—'}</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> +12% vs last month
            </p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recurring Grievances</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{kpis?.recurring_pct !== undefined ? `${kpis.recurring_pct}%` : '—'}</h3>
            <p className="text-xs text-amber-600 font-medium mt-1">Systemic pattern detected</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Root-Cause Clusters</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{kpis?.clusters_count || '—'}</h3>
            <p className="text-xs text-blue-600 font-medium mt-1">Active systemic issues</p>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <GitMerge className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-xs border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Simulated Model Score</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-1">{kpis?.completion_rate || '—'}%</h3>
            <p className="text-xs text-emerald-600 font-medium mt-1">Simulated outcome rate</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Grievance Volume & Repeat Trends</h3>
              <p className="text-xs text-slate-500">Tracking illustrative synthetic submissions vs detected repeat grievances</p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium">Synthetic Chart Data</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorGrievances" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRepeat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D97706" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#D97706" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                <YAxis stroke="#94A3B8" fontSize={12} />
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <Tooltip />
                <Area type="monotone" dataKey="grievances" stroke="#2563EB" fillOpacity={1} fill="url(#colorGrievances)" name="Total Grievances" />
                <Area type="monotone" dataKey="repeat" stroke="#D97706" fillOpacity={1} fill="url(#colorRepeat)" name="Repeat Grievances" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution Donut */}
        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
          <h3 className="text-base font-bold text-slate-800 mb-1">Department Distribution</h3>
          <p className="text-xs text-slate-500 mb-4">Illustrative volume by line department</p>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
            {deptData.map((item, idx) => (
              <div key={item.name} className="flex items-center space-x-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                <span className="text-slate-600 truncate">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emerging Root-Cause Highlights */}
      <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Top Emerging Root-Cause Clusters</h3>
            <p className="text-xs text-slate-500">Systemic issues detected by semantic clustering requiring preventive intervention</p>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">5 Active Clusters</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {clusters.slice(0, 3).map((clu) => (
            <div key={clu.cluster_id} className="border border-slate-200 rounded-xl p-4 hover:border-blue-400 transition-colors bg-slate-50/50">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md">{clu.cluster_id}</span>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">{clu.related_grievances_count} Reports</span>
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">{clu.title}</h4>
              <p className="text-xs text-slate-500 mb-3">{clu.geographic_concentration}</p>
              <div className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 mb-3">
                <span className="font-semibold text-slate-900">Probable Cause:</span> {clu.probable_root_cause}
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Confidence: <strong className="text-slate-800">{clu.similarity_confidence}</strong></span>
                <span className="text-blue-600 font-semibold">{clu.department}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
