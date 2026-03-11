import React, { useState, useEffect } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  LineChart, Line, XAxis, YAxis, CartesianGrid, ScatterChart, Scatter, ZAxis
} from 'recharts';
import GaugeChart from 'react-gauge-chart';
import { ShieldAlert, ShieldCheck, Activity, Target } from 'lucide-react';

const COLORS = ['#10B981', '#EF4444']; // Green for Genuine, Red for Fraud

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  // Mock data for development before API connects
  useEffect(() => {
    // Simulate API fetch
    setTimeout(() => {
      setStats({
        cards: {
          "Total Claims": 1254,
          "Fraudulent Claims": 142,
          "Genuine Claims": 1112,
          "Fraud Rate %": 11.32
        },
        fraudVsGenuine: [
          { name: 'Genuine', value: 1112 },
          { name: 'Fraudulent', value: 142 }
        ],
        monthlyTrend: [
          { month: 'Jan', fraud: 12, genuine: 150 },
          { month: 'Feb', fraud: 19, genuine: 160 },
          { month: 'Mar', fraud: 15, genuine: 140 },
          { month: 'Apr', fraud: 22, genuine: 180 },
          { month: 'May', fraud: 14, genuine: 155 },
          { month: 'Jun', fraud: 30, genuine: 165 },
        ],
        scatterData: [
          { amount: 12000, fraud_prob: 0.1 },
          { amount: 45000, fraud_prob: 0.8 },
          { amount: 2500, fraud_prob: 0.05 },
          { amount: 89000, fraud_prob: 0.95 },
          { amount: 34000, fraud_prob: 0.4 },
          { amount: 15000, fraud_prob: 0.15 },
          { amount: 67000, fraud_prob: 0.85 },
          { amount: 5000, fraud_prob: 0.02 },
        ],
        topHighRiskClaims: [
          { id: 'CLM-1092', type: 'Automobile', amount: '$89,000', probability: '95%', severity: 'High' },
          { id: 'CLM-3421', type: 'Property', amount: '$67,000', probability: '85%', severity: 'High' },
          { id: 'CLM-0192', type: 'Health', amount: '$45,000', probability: '80%', severity: 'High' },
          { id: 'CLM-5521', type: 'Automobile', amount: '$34,000', probability: '40%', severity: 'Medium' },
        ]
      });
    }, 1000);
  }, []);

  if (!stats) return <div className="flex h-[80vh] items-center justify-center text-xl text-indigo-900 animate-pulse">Loading Analytics...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">Fraud Detection Dashboard</h1>
        <div className="text-sm text-slate-500 bg-white px-4 py-2 rounded-full shadow-sm">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Claims</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{stats.cards["Total Claims"]}</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Activity size={20} /></div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Fraudulent Claims</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{stats.cards["Fraudulent Claims"]}</h3>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-lg"><ShieldAlert size={20} /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-l-emerald-500 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Genuine Claims</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{stats.cards["Genuine Claims"]}</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><ShieldCheck size={20} /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-slate-100 border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-slate-500">Fraud Rate</p>
              <h3 className="text-2xl font-bold text-slate-800 mt-1">{stats.cards["Fraud Rate %"]}%</h3>
            </div>
            <div className="p-3 bg-orange-50 text-orange-600 rounded-lg"><Target size={20} /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gauge Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 w-full text-left">Overall System Risk Level</h3>
          <div className="w-full max-w-xs">
            <GaugeChart id="risk-gauge" 
              nrOfLevels={3} 
              colors={["#10B981", "#F59E0B", "#EF4444"]} 
              arcWidth={0.3} 
              percent={stats.cards["Fraud Rate %"] / 100}
              textColor="#1E293B"
              formatTextValue={value => value + '% Risk'}
            />
          </div>
          <p className="text-sm text-slate-500 mt-4 text-center">Current average probability of incoming claims being fraudulent.</p>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Fraud vs Genuine Composition</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.fraudVsGenuine}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {stats.fraudVsGenuine.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value) => new Intl.NumberFormat('en-US').format(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Line Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Monthly Fraud Trend</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.monthlyTrend} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" tick={{fill: '#64748B'}} />
                <YAxis stroke="#64748B" tick={{fill: '#64748B'}} />
                <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Line type="monotone" dataKey="fraud" name="Fraudulent" stroke="#EF4444" strokeWidth={3} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="genuine" name="Genuine" stroke="#10B981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Scatter Plot */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Claim Amount vs. Fraud Probability</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" dataKey="amount" name="Amount" unit="$" stroke="#64748B" tickFormatter={(v) => `$${v/1000}k`} />
                <YAxis type="number" dataKey="fraud_prob" name="Probability" stroke="#64748B" domain={[0, 1]} />
                <ZAxis type="number" range={[50, 400]} />
                <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value, name) => [name === 'Probability' ? `${(value*100).toFixed(1)}%` : `$${value}`, name]} />
                <Scatter name="Claims" data={stats.scatterData} fill="#3B82F6" opacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* High Risk Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Top High-Risk Claims Requiring Audit</h3>
          <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800">View All Alerts &rarr;</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-200">
                <th className="px-4 py-3 font-medium">Claim ID</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Fraud Probability</th>
                <th className="px-4 py-3 font-medium">Risk Level</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {stats.topHighRiskClaims.map((claim, idx) => (
                <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 font-medium text-slate-700">{claim.id}</td>
                  <td className="px-4 py-4 text-slate-600">{claim.type}</td>
                  <td className="px-4 py-4 text-slate-600">{claim.amount}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-slate-200 rounded-full h-2 max-w-[4rem]">
                        <div className={`h-2 rounded-full ${parseFloat(claim.probability) > 80 ? 'bg-red-500' : 'bg-orange-500'}`} style={{width: claim.probability}}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700">{claim.probability}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${claim.severity === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
                      {claim.severity} Risk
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-indigo-600 text-sm font-medium hover:text-indigo-800 px-3 py-1 rounded border border-indigo-200 hover:border-indigo-300 transition-colors bg-white">Investigate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
