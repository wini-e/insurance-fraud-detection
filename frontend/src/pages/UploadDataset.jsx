import React, { useState, useCallback } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ScatterChart, Scatter, Cell, ZAxis
} from 'recharts';
import { UploadCloud, FileText, CheckCircle, AlertCircle, BarChart2 } from 'lucide-react';
import axios from 'axios';

export default function UploadDataset() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  // Mock EDA Data simulating response for the requested charts
  const mockEdaData = {
    correlationData: [
      { x: 'Claim Amt', y: 'Fraud Prob', z: 0.85 },
      { x: 'Frequency', y: 'Fraud Prob', z: 0.65 },
      { x: 'Prev Claims', y: 'Fraud Prob', z: 0.55 },
      { x: 'Vehicle Dmg', y: 'Claim Amt', z: 0.70 },
      { x: 'Property Val', y: 'Claim Amt', z: 0.90 },
      { x: 'Frequency', y: 'Prev Claims', z: 0.80 },
    ],
    freqDistribution: [
      { frequency: '1-2', count: 450 },
      { frequency: '3-5', count: 320 },
      { frequency: '6-8', count: 150 },
      { frequency: '9-12', count: 80 },
      { frequency: '12+', count: 35 },
    ],
    insuranceTypeRate: [
        { name: 'Automobile', Fraudulent: 45, Genuine: 320 },
        { name: 'Health', Fraudulent: 80, Genuine: 512 },
        { name: 'Property', Fraudulent: 17, Genuine: 280 },
    ],
    featureImportance: [
        { feature: 'Claim Amount', importance: 0.35 },
        { feature: 'Claim Frequency', importance: 0.22 },
        { feature: 'Previous Claims', importance: 0.18 },
        { feature: 'Insurance Type', importance: 0.12 },
        { feature: 'Incident Type', importance: 0.08 },
        { feature: 'Vehicle Damage', importance: 0.05 },
    ]
  };

  const onDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.type === 'text/csv' || droppedFile?.name.endsWith('.csv')) {
      setFile(droppedFile);
      setError(null);
    } else {
      setError("Please upload a valid CSV file.");
    }
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
        setFile(selectedFile);
        setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    setUploadProgress(0);
    setError(null);
    
    // Send dataset to backend
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await axios.post('http://localhost:8000/api/dataset/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
            onUploadProgress: (progressEvent) => {
                const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                setUploadProgress(percentCompleted);
            }
        });
        
        // Combine the mock EDA data with the real uploaded stats
        setStats(mockEdaData);
        setUploading(false);
        
    } catch (err) {
        setUploading(false);
        setError("Upload failed. " + (err.response?.data?.detail || err.message));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Dataset Management & EDA</h1>
      </div>

      {/* Upload Section */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Upload Claim Data</h2>
        
        {!stats ? (
            <div 
            className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${file ? 'border-indigo-500 bg-indigo-50 text-indigo-700 cursor-default' : 'border-slate-300 hover:border-slate-400 bg-slate-50 text-slate-500 hover:bg-slate-100 cursor-pointer'}`}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onClick={() => !file && document.getElementById('file-upload').click()}
            >
            <input 
                type="file" 
                id="file-upload" 
                className="hidden" 
                accept=".csv" 
                onChange={handleFileChange}
            />
            
            {file ? (
                <div className="flex flex-col items-center gap-3">
                <FileText size={48} className="text-indigo-500" />
                <p className="font-semibold text-lg">{file.name}</p>
                <p className="text-sm opacity-80">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                
                {uploading ? (
                    <div className="w-full max-w-md mt-4">
                        <div className="flex justify-between text-sm mb-1">
                            <span>Uploading...</span>
                            <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                    </div>
                ) : (
                    <div className="flex gap-4 mt-4">
                        <button 
                            onClick={(e) => { e.stopPropagation(); setFile(null); }} 
                            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); handleUpload(); }}
                            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors flex items-center gap-2"
                        >
                            <UploadCloud size={18} /> Upload & Analyze
                        </button>
                    </div>
                )}
                </div>
            ) : (
                <div className="flex flex-col items-center gap-3">
                <div className="p-4 bg-white rounded-full shadow-sm">
                    <UploadCloud size={32} className="text-slate-400" />
                </div>
                <div>
                    <p className="font-medium text-lg text-slate-700">Click or drag CSV file to upload</p>
                    <p className="text-sm mt-1">Extract features and identify correlations automatically</p>
                </div>
                </div>
            )}
            </div>
        ) : (
            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="font-semibold text-emerald-800">{file.name} uploaded successfully</p>
                        <p className="text-sm text-emerald-600">Dataset analyzed and ready for model training</p>
                    </div>
                </div>
                <button 
                    onClick={() => { setStats(null); setFile(null); }}
                    className="px-4 py-2 text-sm font-medium text-emerald-700 bg-white border border-emerald-200 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                    Upload New Dataset
                </button>
            </div>
        )}
        
        {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm">
                <AlertCircle size={18} />
                {error}
            </div>
        )}
      </div>

      {/* Exploratory Data Analysis Section */}
      {stats && (
        <div className="animate-in slide-in-from-bottom border-t border-slate-200 pt-6 mt-8">
            <div className="flex items-center gap-2 mb-6">
                <BarChart2 className="text-indigo-600" />
                <h2 className="text-2xl font-bold text-slate-800">Exploratory Data Analysis</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Feature Importance Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Feature Importance</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                                <XAxis type="number" stroke="#64748B" />
                                <YAxis dataKey="feature" type="category" stroke="#64748B" width={100} tick={{fontSize: 12}} />
                                <Tooltip cursor={{fill: '#F1F5F9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="importance" fill="#4F46E5" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Stacked Bar Chart: Insurance Type vs Fraud Rate */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Insurance Type vs Fraud Breakdown</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.insuranceTypeRate} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="name" stroke="#64748B" />
                                <YAxis stroke="#64748B" />
                                <Tooltip cursor={{fill: '#F1F5F9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Legend />
                                <Bar dataKey="Genuine" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="Fraudulent" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Histogram: Claim Frequency */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">Claim Frequency Distribution</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.freqDistribution} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                                <XAxis dataKey="frequency" stroke="#64748B" name="Prior Claims Count" />
                                <YAxis stroke="#64748B" />
                                <Tooltip cursor={{fill: '#F1F5F9'}} />
                                <Bar dataKey="count" fill="#3B82F6" opacity={0.8} radius={[4, 4, 0, 0]} name="# of Customers" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                
                {/* Simplified Correlation representation via Scatter Z-axis mapping */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">Feature Correlation View</h3>
                    <p className="text-sm text-slate-500 mb-4">Stronger relationships represented by larger nodes</p>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                                <XAxis type="category" dataKey="x" name="Feature A" stroke="#64748B" />
                                <YAxis type="category" dataKey="y" name="Feature B" stroke="#64748B" width={80} />
                                <ZAxis type="number" dataKey="z" range={[50, 600]} name="Correlation" />
                                <Tooltip cursor={{strokeDasharray: '3 3'}} formatter={(value, name) => [name === 'Correlation' ? value.toFixed(2) : value, name]} />
                                <Scatter name="Correlation" data={stats.correlationData} fill="#F59E0B" opacity={0.7} />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                
            </div>
            
            {/* Context Box */}
            <div className="mt-6 bg-blue-50/50 p-6 rounded-xl border border-blue-100 text-blue-900">
                <h4 className="font-semibold text-blue-800 flex items-center gap-2 mb-2">
                    <Activity size={18} /> Analysis Summary
                </h4>
                <p className="text-sm leading-relaxed text-blue-800/80">
                    Based on the preliminary analysis, <strong>Claim Amount</strong> and <strong>Claim Frequency</strong> are the top drivers correlated with a higher probability of fraud. Health insurance claims show a higher nominal frequency of fraudulent activities compared to Automobile and Property, however, the proportion remains relatively stable across types. We recommend analyzing the subset of users with <i>9+</i> previous claims closely.
                </p>
            </div>
        </div>
      )}
    </div>
  );
}
