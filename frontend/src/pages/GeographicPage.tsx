import React, { useState } from 'react';
import { MapPin, AlertTriangle, Layers, Filter } from 'lucide-react';

export const GeographicPage: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState('Bhopal');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const districtsData: Record<string, any> = {
    Bhopal: {
      total: 142,
      repeat_pct: 38.5,
      top_issues: ["Drinking Water Interruptions (Ward 12 Arera)", "Street Lighting Failures", "Pothole Repairs"],
      emerging_clusters: 2,
      lat: 23.2599,
      lng: 77.4126
    },
    Indore: {
      total: 128,
      repeat_pct: 34.2,
      top_issues: ["Power Transformer Overload (Vijay Nagar)", "Garbage Collection Schedule", "Drainage Chokage"],
      emerging_clusters: 2,
      lat: 22.7196,
      lng: 75.8577
    },
    Gwalior: {
      total: 98,
      repeat_pct: 31.6,
      top_issues: ["Old Age Pension Delays (Lashkar)", "Water Supply Low Pressure", "Ration Distribution"],
      emerging_clusters: 1,
      lat: 26.2183,
      lng: 78.1828
    },
    Jabalpur: {
      total: 92,
      repeat_pct: 29.3,
      top_issues: ["Road Potholes & Cave-ins (Napier Town)", "Streetlights", "Property Mutation Delay"],
      emerging_clusters: 1,
      lat: 23.1815,
      lng: 79.9864
    },
    Ujjain: {
      total: 90,
      repeat_pct: 28.0,
      top_issues: ["Sanitation & Open Drains (Freeganj)", "Stray Cattle Menace", "Water Supply"],
      emerging_clusters: 1,
      lat: 23.1793,
      lng: 75.7849
    }
  };

  const currentDist = districtsData[selectedDistrict] || districtsData['Bhopal'];

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-gradient-to-r from-[#14243A] to-blue-900 text-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-blue-300 font-semibold uppercase tracking-wider mb-1">
            <MapPin className="w-4 h-4" /> Madhya Pradesh Geographic Intelligence
          </div>
          <h2 className="text-2xl font-bold tracking-tight">District & Ward Hotspot Analysis</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Geographic concentration of public grievances across Madhya Pradesh districts with simulated OpenStreetMap coordinate mapping.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-white/10 p-3 rounded-xl border border-white/20">
          <label className="text-xs font-semibold text-blue-200">Select District:</label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-blue-950 text-white font-bold text-sm px-3 py-1.5 rounded-lg border border-blue-400 focus:outline-hidden"
          >
            {Object.keys(districtsData).map((d) => (
              <option key={d} value={d}>{d} District</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* District Stats Card */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">{selectedDistrict} District Profile</h3>
              <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full">Active Hotspot</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 block">Total Grievances</span>
                <span className="text-2xl font-extrabold text-slate-800 mt-1 block">{currentDist.total}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 block">Repeat %</span>
                <span className="text-2xl font-extrabold text-amber-600 mt-1 block">{currentDist.repeat_pct}%</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Top Recurring Issues:</h4>
              <ul className="space-y-2">
                {currentDist.top_issues.map((issue: string, idx: number) => (
                  <li key={idx} className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{issue}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900 flex justify-between items-center">
              <span>Emerging Systemic Clusters:</span>
              <strong className="text-blue-700 text-sm">{currentDist.emerging_clusters} Clusters</strong>
            </div>
          </div>
        </div>

        {/* Simulated Map Container */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-xs border border-slate-200 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Madhya Pradesh District Heatmap</h3>
              <p className="text-xs text-slate-500">Interactive OpenStreetMap Node View — Coordinates: {currentDist.lat}, {currentDist.lng}</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Live GIS Sync</span>
          </div>

          <div className="flex-1 min-h-[400px] bg-slate-100 rounded-xl border border-slate-200 relative overflow-hidden flex items-center justify-center">
            {/* Background Grid Representation */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

            {/* Simulated Map UI */}
            <div className="absolute inset-4 border border-slate-300 rounded-lg bg-[#eef2f6] flex flex-col items-center justify-center p-6 text-center shadow-inner">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg mb-3 animate-bounce">
                <MapPin className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-800">{selectedDistrict} District Headquarters</h4>
              <p className="text-xs text-slate-600 max-w-md mt-1">
                Showing grievance concentration nodes across {selectedDistrict}. High-density clusters highlighted in red/amber.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-red-600 text-white rounded-full text-xs font-semibold shadow-xs">High Density Hotspot</span>
                <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-semibold shadow-xs">Moderate Concentration</span>
                <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold shadow-xs">Normal Service Zone</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
