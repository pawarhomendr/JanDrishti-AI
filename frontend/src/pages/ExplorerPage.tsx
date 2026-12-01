import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/api';
import { Search, Filter, RefreshCw, ChevronLeft, ChevronRight, Globe, AlertCircle } from 'lucide-react';

export const ExplorerPage: React.FC = () => {
  const [grievances, setGrievances] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [district, setDistrict] = useState('All');
  const [status, setStatus] = useState('All');
  const [offset, setOffset] = useState(0);
  const limit = 15;
  const [selectedGrievance, setSelectedGrievance] = useState<any>(null);

  const fetchGrievances = () => {
    apiClient.getGrievances({
      search: search || undefined,
      department: department !== 'All' ? department : undefined,
      district: district !== 'All' ? district : undefined,
      status: status !== 'All' ? status : undefined,
      limit,
      offset
    }).then(res => {
      setGrievances(res.items);
      setTotal(res.total);
    });
  };

  useEffect(() => {
    fetchGrievances();
  }, [offset, department, district, status]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOffset(0);
    fetchGrievances();
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800">CM Helpline Grievance Explorer</h3>
            <p className="text-xs text-slate-500">Search and filter across {total} synthetic grievances with PII protection</p>
          </div>
          <button
            onClick={() => { setSearch(''); setDepartment('All'); setDistrict('All'); setStatus('All'); setOffset(0); }}
            className="flex items-center space-x-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>

        {/* Filters */}
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search grievance text or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <select
              value={department}
              onChange={(e) => { setDepartment(e.target.value); setOffset(0); }}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Departments</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Electricity">Electricity</option>
              <option value="Pension">Pension</option>
              <option value="Roads">Roads</option>
              <option value="Sanitation">Sanitation</option>
            </select>
          </div>

          <div>
            <select
              value={district}
              onChange={(e) => { setDistrict(e.target.value); setOffset(0); }}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Districts</option>
              <option value="Bhopal">Bhopal</option>
              <option value="Indore">Indore</option>
              <option value="Gwalior">Gwalior</option>
              <option value="Jabalpur">Jabalpur</option>
              <option value="Ujjain">Ujjain</option>
            </select>
          </div>

          <div>
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setOffset(0); }}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Resolved">Resolved</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Escalated">Escalated</option>
            </select>
          </div>
        </form>

        {/* Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                <th className="p-3.5">ID / Date</th>
                <th className="p-3.5">Complaint Description</th>
                <th className="p-3.5">Department / Category</th>
                <th className="p-3.5">Location</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Cluster / Repeat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {grievances.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No grievances found matching your filters.
                  </td>
                </tr>
              ) : (
                grievances.map((item) => (
                  <tr
                    key={item.grievance_id}
                    onClick={() => setSelectedGrievance(item)}
                    className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                  >
                    <td className="p-3.5 font-medium text-blue-600 whitespace-nowrap">
                      <div>{item.grievance_id}</div>
                      <div className="text-xs text-slate-400 font-normal">{item.submission_date}</div>
                    </td>
                    <td className="p-3.5 text-slate-800 max-w-xs truncate">
                      {item.description}
                    </td>
                    <td className="p-3.5">
                      <div className="font-medium text-slate-800">{item.department}</div>
                      <div className="text-xs text-slate-500">{item.category}</div>
                    </td>
                    <td className="p-3.5 text-slate-600 whitespace-nowrap">
                      <div>{item.district}</div>
                      <div className="text-xs text-slate-400">{item.block_ward}</div>
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        item.status === 'Resolved' ? 'bg-emerald-100 text-emerald-800' :
                        item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        item.status === 'Escalated' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      {item.repeat_indicator ? (
                        <span className="px-2 py-1 bg-amber-50 text-amber-800 rounded-md text-xs font-bold border border-amber-200">
                          {item.similarity_cluster}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Single</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <div className="text-xs text-slate-500">
            Showing {offset + 1} to {Math.min(offset + limit, total)} of {total} grievances
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setOffset(Math.max(0, offset - limit))}
              disabled={offset === 0}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 disabled:opacity-50 hover:bg-slate-100"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setOffset(offset + limit)}
              disabled={offset + limit >= total}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 disabled:opacity-50 hover:bg-slate-100"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedGrievance && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold bg-blue-100 text-blue-800 px-2 py-1 rounded-md">
                  {selectedGrievance.grievance_id}
                </span>
                <h4 className="text-lg font-bold text-slate-900 mt-2">Grievance Detail View</h4>
              </div>
              <button
                onClick={() => setSelectedGrievance(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-xs font-semibold text-slate-500 block mb-1">Complaint Description:</span>
                <p className="text-slate-800">{selectedGrievance.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-slate-500 block">Department:</span>
                  <span className="text-slate-800 font-medium">{selectedGrievance.department}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-slate-500 block">Category:</span>
                  <span className="text-slate-800 font-medium">{selectedGrievance.category}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-250">
                  <span className="text-xs font-semibold text-slate-500 block">Location:</span>
                  <span className="text-slate-800 font-medium">{selectedGrievance.district}, {selectedGrievance.block_ward}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-slate-500 block">Submission Date:</span>
                  <span className="text-slate-800 font-medium">{selectedGrievance.submission_date}</span>
                </div>
              </div>

              <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-blue-800 block">Synthetic Complainant ID</span>
                  <span className="text-xs text-blue-600 font-mono">{selectedGrievance.complainant_id} (PII Protected)</span>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  selectedGrievance.repeat_indicator ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {selectedGrievance.repeat_indicator ? `Cluster: ${selectedGrievance.similarity_cluster}` : 'Single Instance'}
                </span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedGrievance(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
