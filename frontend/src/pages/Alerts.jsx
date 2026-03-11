import React, { useState } from 'react';
import { Search, Filter, ShieldAlert, AlertTriangle, ChevronDown } from 'lucide-react';

export default function Alerts() {
  const [filter, setFilter] = useState('All');
  
  // Mock Alert Data
  const alerts = [
    { id: 'ALR-9921', claimId: 'CLM-1092', type: 'Automobile', amount: 89000, prob: 95, risk: 'High', date: '2023-10-24T14:32:00Z', status: 'Pending Review', score: 98 },
    { id: 'ALR-9922', claimId: 'CLM-3421', type: 'Property', amount: 67000, prob: 85, risk: 'High', date: '2023-10-24T11:15:00Z', status: 'In Investigation', score: 91 },
    { id: 'ALR-9923', claimId: 'CLM-0192', type: 'Health', amount: 45000, prob: 80, risk: 'High', date: '2023-10-23T09:45:00Z', status: 'Pending Review', score: 87 },
    { id: 'ALR-9924', claimId: 'CLM-5521', type: 'Automobile', amount: 34000, prob: 40, risk: 'Medium', date: '2023-10-23T16:20:00Z', status: 'Pending Review', score: 65 },
    { id: 'ALR-9925', claimId: 'CLM-1188', type: 'Property', amount: 125000, prob: 92, risk: 'High', date: '2023-10-22T10:05:00Z', status: 'Resolved - Fraud', score: 95 },
    { id: 'ALR-9926', claimId: 'CLM-4432', type: 'Health', amount: 12000, prob: 55, risk: 'Medium', date: '2023-10-21T13:40:00Z', status: 'Pending Review', score: 72 },
  ];

  const filteredAlerts = alerts.filter(a => filter === 'All' ? true : a.risk === filter);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <ShieldAlert className="text-red-500" size={32} /> 
                Fraud Risk Alerts
            </h1>
            <p className="text-slate-500 mt-1">Review and investigate high-probability fraudulent claims</p>
        </div>
        <div className="flex items-center gap-3">
             <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
                Export CSV
             </button>
             <button className="px-4 py-2 bg-indigo-600 border border-transparent text-white font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">
                Generate Report
             </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full text-slate-500 max-w-md">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" />
                <input 
                    type="text" 
                    placeholder="Search by Claim ID or Type..." 
                    className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
                />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="flex items-center text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg p-1">
                    <button onClick={() => setFilter('All')} className={`px-3 py-1.5 rounded-md transition-colors ${filter === 'All' ? 'bg-slate-100 text-slate-800' : 'hover:bg-slate-50'}`}>All</button>
                    <button onClick={() => setFilter('High')} className={`px-3 py-1.5 rounded-md transition-colors ${filter === 'High' ? 'bg-red-50 text-red-700' : 'hover:bg-slate-50'}`}>High Risk</button>
                    <button onClick={() => setFilter('Medium')} className={`px-3 py-1.5 rounded-md transition-colors ${filter === 'Medium' ? 'bg-orange-50 text-orange-700' : 'hover:bg-slate-50'}`}>Medium Risk</button>
                </div>
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="px-6 py-4 font-semibold">Alert ID</th>
                <th className="px-6 py-4 font-semibold">Claim Details</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Fraud Risk Score</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAlerts.map((alert, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4">
                      <div className="font-medium text-slate-800">{alert.id}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{new Date(alert.date).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4">
                      <div className="font-medium text-indigo-600 cursor-pointer hover:underline">{alert.claimId}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{alert.type} Insurance</div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-700">
                      ${alert.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                          <div className={`flex items-center justify-center p-2 rounded-lg 
                                ${alert.score >= 90 ? 'bg-red-100 text-red-600' : 
                                  alert.score >= 80 ? 'bg-orange-100 text-orange-600' : 
                                  'bg-amber-100 text-amber-600'}`}>
                              <AlertTriangle size={18} />
                          </div>
                          <div>
                              <div className="font-bold text-slate-800">{alert.prob}% Prob.</div>
                              <div className={`text-xs font-semibold uppercase tracking-wider mt-0.5
                                 ${alert.risk === 'High' ? 'text-red-600' : 'text-orange-600'}`}>
                                  {alert.risk} Risk
                              </div>
                          </div>
                      </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border
                        ${alert.status === 'Pending Review' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
                          alert.status === 'In Investigation' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 
                            ${alert.status === 'Pending Review' ? 'bg-amber-500' : 
                              alert.status === 'In Investigation' ? 'bg-blue-500' :
                              'bg-slate-500'}`}></span>
                        {alert.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="px-3 py-1.5 border border-slate-200 text-slate-600 text-sm font-medium rounded hover:bg-white hover:border-slate-300 hover:text-indigo-600 transition-colors bg-slate-50">
                        Investigate
                    </button>
                  </td>
                </tr>
              ))}
              
              {filteredAlerts.length === 0 && (
                  <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                          <ShieldCheck size={48} className="mx-auto text-emerald-400 mb-3" />
                          <p className="text-lg font-medium text-slate-700">No {filter !== 'All' ? filter : ''} Risk Alerts Found</p>
                          <p className="text-sm mt-1">There are currently no flagged claims matching your criteria.</p>
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination mock */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between text-sm text-slate-600">
            <div>Showing 1 to {filteredAlerts.length} of {filteredAlerts.length} results</div>
            <div className="flex gap-1">
                <button className="px-3 py-1 border border-slate-200 rounded bg-white text-slate-400 cursor-not-allowed">Previous</button>
                <button className="px-3 py-1 border border-indigo-600 rounded bg-indigo-50 text-indigo-700 font-medium">1</button>
                <button className="px-3 py-1 border border-slate-200 rounded bg-white hover:bg-slate-50">Next</button>
            </div>
        </div>
      </div>
    </div>
  );
}
