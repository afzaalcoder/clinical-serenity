/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { PatientDashboard } from './components/dashboard/PatientDashboard';
import { InventoryList } from './components/inventory/InventoryList';
import { SymptomChecker } from './components/lab/SymptomChecker';
import { LaboratoryEntry } from './components/lab/LaboratoryEntry';
import { MedicineDetail } from './components/medicine/MedicineDetail';
import { AuthPage } from './components/auth/AuthPage';
import { GlobalStateProvider, useGlobalState } from './context/GlobalStateContext';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) {
  const { user, loading } = useGlobalState();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
          <p className="text-slate-500 font-medium animate-pulse">Authenticating...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'Administrator') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAuthRoute = location.pathname === '/login';

  if (isAuthRoute) {
    return <>{children}</>;
  }

  if (isAdminRoute) {
    return (
      <ProtectedRoute adminOnly>
        <div className="flex min-h-screen bg-slate-50/30">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <GlobalStateProvider>
      <Router>
        <LayoutWrapper>
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<AuthPage />} />

            {/* Patient Routes */}
            <Route path="/" element={<PatientDashboard />} />
            <Route path="/symptoms" element={<SymptomChecker />} />
            <Route path="/lab" element={<LaboratoryEntry />} />
            <Route path="/medicine/:id" element={<MedicineDetail />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<InventoryList />} />
            <Route path="/admin/inventory" element={<InventoryList />} />
            <Route path="/admin/users" element={<div className="p-8 text-2xl font-bold">User Management (Coming Soon)</div>} />
            <Route path="/admin/reports" element={<div className="p-8 text-2xl font-bold">Report Logs (Coming Soon)</div>} />
            <Route path="/admin/settings" element={<div className="p-8 text-2xl font-bold">Settings (Coming Soon)</div>} />
          </Routes>
        </LayoutWrapper>
      </Router>
    </GlobalStateProvider>
  );
}
