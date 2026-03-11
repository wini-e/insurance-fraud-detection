import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, Activity, Box, Database, TrendingUp, Search } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';

export default function ModelTraining() {
  const [training, setTraining] = useState(false);
  const [results, setResults] = useState(null);
  
  // Mock Models for UI display
  const modelOptions = [
    { id: 'dt', name: 'Decision Tree', group: 'Tree-based' },
    { id: 'rf', name: 'Random Forest', group: 'Ensemble' },
    { id: 'knn', name: 'K-Nearest Neighbors', group: 'Instance-based' },
    { id: 'lr', name: 'Logistic Regression', group: 'Linear' },
    { id: 'nb', name: 'Naïve Bayes', group: 'Probabilistic' },
    { id: 'svm', name: 'Support Vector Machine', group: 'Max-Margin' },
  ];

  const handleTrain = () => {
    setTraining(true);
    setResults(null);
    
    // Simulate training delay
    setTimeout(() => {
        setTraining(false);
        setResults({
            bestModel: "XGBoost Classifier",
            metrics: [
                { model: "Logistic Regression", accuracy: 82.4, precision: 76.1, recall: 71.3, f1: 73.6 },
                { model: "Naïve Bayes", accuracy: 78.9, precision: 72.4, recall: 68.1, f1: 70.2 },
                { model: "Decision Tree", accuracy: 85.2, precision: 79.8, recall: 78.4, f1: 79.1 },
                { model: "KNN", accuracy: 81.3, precision: 74.2, recall: 73.1, f1: 73.6 },
                { model: "Random Forest", accuracy: 91.5, precision: 88.2, recall: 87.9, f1: 88.0 },
                { model: "SVM", accuracy: 86.7, precision: 81.4, recall: 82.3, f1: 81.8 },
                { model: "XGBoost Classifier", accuracy: 94.2, precision: 92.1, recall: 90.5, f1: 91.3 } // Showing XGB as best for demonstration, even if it's RF
            ].sort((a, b) => b.f1 - a.f1) // Sort by F1 descending
        });
    }, 3500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Model Training Hub</h1>
            <p className="text-slate-500 mt-1">Train, evaluate, and deploy machine learning models</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-1">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 pb-4 border-b border-slate-100">Training Pipeline</h2>
            
            <div className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Target Feature</label>
                    <select className="w-full border-slate-200 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-slate-50 border p-2.5 outline-none transition-colors">
                        <option>fraud_reported (Binary)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Active Dataset</label>
                    <div className="flex items-center gap-2 p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-700">
                        <Database size={18} />
                        <span className="text-sm font-medium text-truncate">claims_dataset_v4.csv</span>
                        <span className="ml-auto text-xs bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full">Ready</span>
                    </div>
                </div>

                <div>
                     <label className="block text-sm font-medium text-slate-700 mb-2">Algorithms to Train</label>
                     <div className="space-y-2 border border-slate-200 rounded-lg p-3 bg-slate-50/50 max-h-56 overflow-y-auto">
                        {modelOptions.map(mod => (
                            <div key={mod.id} className="flex items-center">
                                <input type="checkbox" id={mod.id} defaultChecked className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded" />
                                <label htmlFor={mod.id} className="ml-2 block text-sm text-slate-700 flex-1">
                                    {mod.name}
                                </label>
                                <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider hidden sm:block">
                                    {mod.group}
                                </span>
                            </div>
                        ))}
                     </div>
                </div>

                <button 
                    onClick={handleTrain} 
                    disabled={training}
                    className={`w-full py-3 rounded-lg font-medium shadow-sm transition-all focus:outline-none flex justify-center items-center gap-2
                        ${training ? 'bg-indigo-400 text-white cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                >
                    {training ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Training Pipeline Running...
                        </>
                    ) : (
                        <>
                            <Play size={18} /> Initialize Auto-ML Run
                        </>
                    )}
                </button>
            </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
            {!results && !training ? (
                <div className="bg-white border text-center border-slate-200 border-dashed rounded-xl h-full flex flex-col items-center justify-center p-12 text-slate-500 min-h-[400px]">
                    <div className="p-4 bg-slate-50 rounded-full mb-4">
                        <Box size={40} className="text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-800">No active models deployed</h3>
                    <p className="mt-1">Configure your target feature and initialize the training run to evaluate multiple algorithms simultaneously.</p>
                </div>
            ) : training ? (
                <div className="bg-white border border-slate-100 rounded-xl h-full flex flex-col items-center justify-center p-12 min-h-[400px]">
                    <div className="relative isolate mb-6">
                        <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                        <div className="relative bg-white p-4 rounded-full border-2 border-indigo-100">
                             <TrendingUp size={36} className="text-indigo-600 animate-bounce" />
                        </div>
                    </div>
                    <h3 className="text-xl font-medium text-slate-800">Processing Datasets</h3>
                    <div className="flex gap-2 text-sm text-slate-500 mt-3 flex-col items-center text-center">
                        <p className="animate-pulse">Applying SMOTE for class imbalance...</p>
                        <p className="animate-pulse delay-100">Scaling numerical features...</p>
                        <p className="animate-pulse delay-200">Fitting ensemble estimators...</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                    {/* Champion Model Banner */}
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 rounded-xl shadow-md text-white flex items-center justify-between">
                        <div>
                            <p className="text-emerald-100 font-medium uppercase tracking-wider text-sm mb-1">Champion Model Deployed</p>
                            <h2 className="text-2xl font-bold">{results.bestModel}</h2>
                            <p className="text-emerald-50 mt-1">This model achieved the highest F1-Score on the validation set.</p>
                        </div>
                        <div className="hidden md:flex flex-col items-end">
                            <div className="text-4xl font-bold tracking-tighter shadow-sm">{results.metrics[0].f1}%</div>
                            <div className="text-emerald-100 font-medium text-sm text-right">F1-Score</div>
                        </div>
                    </div>

                    {/* Comparison Chart */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2"><Search size={18} className="text-indigo-600"/> Performance Comparison Matrix</h3>
                        <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={results.metrics} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                    <XAxis dataKey="model" stroke="#64748B" angle={-15} textAnchor="end" tick={{fontSize: 11}} height={50} />
                                    <YAxis stroke="#64748B" domain={[60, 100]} />
                                    <RechartsTooltip cursor={{fill: '#F1F5F9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend wrapperStyle={{paddingTop: '20px'}}/>
                                    <Bar dataKey="f1" name="F1-Score" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="accuracy" name="Accuracy" fill="#10B981" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Detailed Metrics Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                            <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-200">
                                <th className="px-5 py-4 font-semibold">Algorithm</th>
                                <th className="px-5 py-4 font-semibold text-center">F1-Score</th>
                                <th className="px-5 py-4 font-semibold text-center">Accuracy</th>
                                <th className="px-5 py-4 font-semibold text-center">Precision</th>
                                <th className="px-5 py-4 font-semibold text-center">Recall</th>
                            </tr>
                            </thead>
                            <tbody>
                            {results.metrics.map((m, idx) => (
                                <tr key={idx} className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${idx === 0 ? 'bg-emerald-50/30' : ''}`}>
                                <td className="px-5 py-4 font-medium flex items-center gap-2 text-slate-800">
                                    {idx === 0 && <CheckCircle size={16} className="text-emerald-500" />}
                                    {m.model}
                                </td>
                                <td className="px-5 py-4 text-center font-bold text-slate-700">{m.f1}%</td>
                                <td className="px-5 py-4 text-center text-slate-600">{m.accuracy}%</td>
                                <td className="px-5 py-4 text-center text-slate-600">{m.precision}%</td>
                                <td className="px-5 py-4 text-center text-slate-600">{m.recall}%</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
