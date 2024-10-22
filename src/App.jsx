import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Admin from './components/AdminPanel/Admin';
import VerifyQR from './components/VerifyQr/VerifyQRCode';
import Dashboard from './components/Dashboard/Dashboard.jsx';
import Reports from './components/Reports/Reports.jsx';
import PurchaseList from './components/PurchaseList/PurchaseList.jsx';
import Header from './components/Header/Header.jsx';
import Login from './components/Login/Login.jsx';
import ProtectedRoute from './components/Login/ProtectedRoute.jsx';
import PublicRoute from './components/Login/PublicRoute.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-management"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/purchaselists"
          element={
            <ProtectedRoute>
              <PurchaseList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/verifyqr/:uniqueCode"
          element={
            <ProtectedRoute>
              <VerifyQR />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/header"
          element={
            <ProtectedRoute>
              <Header />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
