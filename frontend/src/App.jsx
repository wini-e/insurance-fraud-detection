import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layout
function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 rounded-lg">
      <aside className="w-64 bg-indigo-900 text-white min-h-screen shadow-lg">
        <div className="p-6">
          <h2 className="text-xl font-bold">Fraud Detection</h2>
        </div>
        <nav className="mt-6 flex flex-col gap-2 p-4">
          <a href="/dashboard" className="px-4 py-2 hover:bg-indigo-800 rounded transition-colors">Dashboard</a>
          <a href="/upload" className="px-4 py-2 hover:bg-indigo-800 rounded transition-colors">Dataset</a>
          <a href="/models" className="px-4 py-2 hover:bg-indigo-800 rounded transition-colors">Model Training</a>
          <a href="/predict" className="px-4 py-2 hover:bg-indigo-800 rounded transition-colors">Predict Claim</a>
          <a href="/alerts" className="px-4 py-2 hover:bg-indigo-800 rounded transition-colors">Fraud Alerts</a>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-slate-50 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

import Dashboard from './pages/Dashboard';
import UploadDataset from './pages/UploadDataset';
import ModelTraining from './pages/ModelTraining';
import Prediction from './pages/Prediction';
import Alerts from './pages/Alerts';
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/upload" element={<Layout><UploadDataset /></Layout>} />
        <Route path="/models" element={<Layout><ModelTraining /></Layout>} />
        <Route path="/predict" element={<Layout><Prediction /></Layout>} />
        <Route path="/alerts" element={<Layout><Alerts /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
