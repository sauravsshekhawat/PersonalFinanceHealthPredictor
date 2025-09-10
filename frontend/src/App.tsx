import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './components/auth/AuthGuard';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { LandingPage } from './pages/LandingPage';
import { IncomeExpenses } from './pages/IncomeExpenses';
import { DebtManagement } from './pages/DebtManagement';
import { SavingsGoals } from './pages/SavingsGoals';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route path="" element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="income-expenses" element={<IncomeExpenses />} />
            <Route path="debt-management" element={<DebtManagement />} />
            <Route path="savings-goals" element={<SavingsGoals />} />
            <Route path="health-score" element={<div>Health Score Details - Coming Soon</div>} />
            <Route path="debt-optimizer" element={<div>Debt Optimizer - Coming Soon</div>} />
            <Route path="goals" element={<div>Goals - Coming Soon</div>} />
            <Route path="reports" element={<div>Reports - Coming Soon</div>} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
