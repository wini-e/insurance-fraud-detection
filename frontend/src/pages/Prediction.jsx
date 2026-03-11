import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Activity, Send, AlertTriangle } from 'lucide-react';

export default function Prediction() {
  const [formData, setFormData] = useState({
    insurance_type: 'Automobile',
    claim_amount: '',
    incident_type: 'Collision',
    claim_frequency: '1',
    previous_claims: '0',
    vehicle_damage: 'Yes',
    treatment_code: '',
    property_value: ''
  });

  const [predicting, setPredicting] = useState(false);
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = (e) => {
    e.preventDefault();
    setPredicting(true);
    setResult(null);
    
    // Simulate Prediction API Call
    setTimeout(() => {
        setPredicting(false);
        
        // Mock simple logic for demonstration
        const amt = parseFloat(formData.claim_amount || 0);
        const freq = parseInt(formData.claim_frequency || 1);
        let prob = 0.15;
        
        if (amt > 50000) prob += 0.4;
        if (freq > 3) prob += 0.3;
        if (formData.previous_claims > 2) prob += 0.2;
        
        prob = Math.min(prob, 0.98); // Cap at 98%
        
        let risk = "Low";
        if (prob > 0.75) risk = "High";
        else if (prob > 0.4) risk = "Medium";
        
        setResult({
            prediction: prob > 0.5 ? "Fraudulent Claim" : "Genuine Claim",
            probability: (prob * 100).toFixed(1),
            riskLevel: risk,
            factors: [
                { name: "Claim Amount Exception", impact: amt > 50000 ? "High" : "Normal" },
                { name: "Filing Frequency", impact: freq > 3 ? "High" : "Normal" }
            ]
        });
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold text-slate-800">Fraud Prediction Engine</h1>
            <p className="text-slate-500 mt-1">Real-time inference using the currently deployed XGBoost Champion Model</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Prediction Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 lg:col-span-2">
            <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <Activity className="text-indigo-600"/> Claim Details Input
            </h2>
            
            <form onSubmit={handlePredict} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Insurance Type</label>
                        <select name="insurance_type" value={formData.insurance_type} onChange={handleChange} required
                            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow">
                            <option value="Automobile">Automobile</option>
                            <option value="Health">Health</option>
                            <option value="Property">Property</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Claim Amount ($)</label>
                        <input type="number" name="claim_amount" value={formData.claim_amount} onChange={handleChange} required placeholder="e.g. 15000"
                            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
                    </div>

                    {formData.insurance_type === 'Automobile' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Incident Type</label>
                                <select name="incident_type" value={formData.incident_type} onChange={handleChange} required
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow">
                                    <option value="Collision">Collision</option>
                                    <option value="Theft">Theft</option>
                                    <option value="Weather">Weather Damage</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Extensive Vehicle Damage?</label>
                                <select name="vehicle_damage" value={formData.vehicle_damage} onChange={handleChange} required
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow">
                                    <option value="Yes">Yes</option>
                                    <option value="No">No</option>
                                </select>
                            </div>
                        </>
                    )}

                    {formData.insurance_type === 'Health' && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Treatment Code</label>
                            <input type="text" name="treatment_code" value={formData.treatment_code} onChange={handleChange} required placeholder="e.g. D9223"
                                className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
                        </div>
                    )}
                    
                    {formData.insurance_type === 'Property' && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Estimated Property Value ($)</label>
                            <input type="number" name="property_value" value={formData.property_value} onChange={handleChange} required placeholder="e.g. 450000"
                                className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Claim Frequency (Last 12 Mo)</label>
                        <input type="number" name="claim_frequency" value={formData.claim_frequency} onChange={handleChange} required min="1"
                            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Total Previous Claims</label>
                        <input type="number" name="previous_claims" value={formData.previous_claims} onChange={handleChange} required min="0"
                            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow" />
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                    <button 
                        type="submit" 
                        disabled={predicting}
                        className={`w-full md:w-auto px-8 py-3 rounded-lg font-medium shadow-sm flex justify-center items-center gap-2 transition-all focus:outline-none 
                            ${predicting ? 'bg-indigo-400 text-white cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}
                    >
                        {predicting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Analyzing Claim...
                            </>
                        ) : (
                            <><Send size={18} /> Execute Real-time Analysis</>
                        )}
                    </button>
                </div>
            </form>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-1">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 pb-4 border-b border-slate-100">Inference Result</h2>
            
            {!result && !predicting && (
                <div className="bg-slate-50 border border-slate-200 border-dashed rounded-xl h-64 flex flex-col items-center justify-center p-6 text-slate-500 text-center">
                    <Activity size={32} className="text-slate-300 mb-3" />
                    <p>Awaiting input parameters to generate fraud probability score.</p>
                </div>
            )}
            
            {predicting && (
                 <div className="bg-slate-50 border border-slate-200 rounded-xl h-64 flex flex-col items-center justify-center p-6 text-slate-500 text-center">
                    <div className="relative isolate mb-4">
                        <div className="absolute inset-0 bg-indigo-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                        <AlertTriangle size={40} className="text-indigo-400 animate-pulse relative" />
                    </div>
                    <p className="animate-pulse">Evaluating patterns...</p>
                </div>
            )}
            
            {result && !predicting && (
                <div className={`rounded-xl border p-6 shadow-sm animate-in slide-in-from-right-4 duration-500 ${result.riskLevel === 'High' ? 'bg-red-50 border-red-100' : result.riskLevel === 'Medium' ? 'bg-orange-50 border-orange-100' : 'bg-emerald-50 border-emerald-100'}`}>
                    <div className="flex justify-between items-start mb-6">
                        <div className={`p-3 rounded-full ${result.riskLevel === 'High' ? 'bg-red-100 text-red-600' : result.riskLevel === 'Medium' ? 'bg-orange-100 text-orange-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {result.riskLevel === 'High' || result.riskLevel === 'Medium' ? <ShieldAlert size={28} /> : <ShieldCheck size={28} />}
                        </div>
                        <span className={`px-3 py-1 font-bold text-xs uppercase tracking-wider rounded-full ${result.riskLevel === 'High' ? 'bg-red-200 text-red-800' : result.riskLevel === 'Medium' ? 'bg-orange-200 text-orange-800' : 'bg-emerald-200 text-emerald-800'}`}>
                            {result.riskLevel} Risk
                        </span>
                    </div>
                    
                    <div className="mb-6">
                        <p className={`text-sm font-medium mb-1 ${result.riskLevel === 'High' ? 'text-red-700/80' : result.riskLevel === 'Medium' ? 'text-orange-700/80' : 'text-emerald-700/80'}`}>Probability Score</p>
                        <div className="flex items-baseline gap-2">
                            <span className={`text-5xl font-extrabold ${result.riskLevel === 'High' ? 'text-red-600' : result.riskLevel === 'Medium' ? 'text-orange-600' : 'text-emerald-600'}`}>
                                {result.probability}%
                            </span>
                        </div>
                        <p className={`text-xl font-bold mt-2 ${result.riskLevel === 'High' ? 'text-red-800' : result.riskLevel === 'Medium' ? 'text-orange-800' : 'text-emerald-800'}`}>
                            {result.prediction}
                        </p>
                    </div>

                    <div className={`pt-4 border-t ${result.riskLevel === 'High' ? 'border-red-200/60' : result.riskLevel === 'Medium' ? 'border-orange-200/60' : 'border-emerald-200/60'}`}>
                        <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${result.riskLevel === 'High' ? 'text-red-800/60' : result.riskLevel === 'Medium' ? 'text-orange-800/60' : 'text-emerald-800/60'}`}>Key Interpretability Factors</p>
                        <ul className="space-y-2">
                            {result.factors.map((f, i) => (
                                <li key={i} className="flex justify-between items-center text-sm">
                                    <span className={`${result.riskLevel === 'High' ? 'text-red-800' : result.riskLevel === 'Medium' ? 'text-orange-800' : 'text-emerald-800'}`}>{f.name}</span>
                                    <span className={`font-semibold ${f.impact === 'High' ? 'text-red-600' : 'text-slate-600'}`}>{f.impact}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
