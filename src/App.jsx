import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportCrime from './pages/ReportCrime';
import WitnessForm from './pages/WitnessForm';
import Dashboard from './pages/Dashboard';
import CaseDetails from './pages/CaseDetails';
import CrimeStats from './pages/CrimeStats';
import Verdicts from './pages/Verdicts';
import NotFound from './pages/NotFound';

import './App.css';

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route 
          path="/report" 
          element={
            <PrivateRoute>
              <ReportCrime />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/witness" 
          element={
            <PrivateRoute>
              <WitnessForm />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/dashboard" 
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/case/:id" 
          element={
            <PrivateRoute>
              <CaseDetails />
            </PrivateRoute>
          } 
        />

        <Route path="/stats" element={<CrimeStats />} />
        <Route path="/verdicts" element={<Verdicts />} />

        {/* Catch all unmatched routes */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
