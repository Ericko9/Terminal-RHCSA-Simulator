import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Homepage } from './components/Homepage';
import { ScenarioList } from './components/ScenarioList';
import { TerminalSimulator } from './components/TerminalSimulator';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { ScenarioBuilder } from './components/ScenarioBuilder';
import { ResultsPage } from './components/ResultsPage';
import { ThemeProvider } from './components/ThemeProvider';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/scenarios/:mode" element={<ScenarioList />} />
            <Route path="/simulator/:mode/:scenarioId" element={<TerminalSimulator />} />
            <Route path="/results/:mode/:scenarioId" element={<ResultsPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/scenario/new" element={<ScenarioBuilder />} />
            <Route path="/admin/scenario/edit/:id" element={<ScenarioBuilder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toaster />
        </div>
      </Router>
    </ThemeProvider>
  );
}