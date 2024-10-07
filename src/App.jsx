import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Admin from './components/AdminPanel/Admin';
import VerifyQR from './components/VerifyQRCode';
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import Reports from "./components/Reports/Reports.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Admin />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/verifyqr/:uniqueCode" element={<VerifyQR />} />
        <Route path="/reports" element={<Reports/>} />
      </Routes>
    </Router>
  );
}

export default App;
