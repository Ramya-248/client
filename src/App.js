import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Orders from './pages/Orders';
import RepairServices from './pages/RepairServices';
import ContactSupport from './pages/ContactSupport';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-4">Garage Go</h1>
        <p className="text-lg text-gray-600 mb-6">Modern automobile tools & repair services</p>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/repair-services" element={<RepairServices />} />
            <Route path="/contact-support" element={<ContactSupport />} />
          </Routes>
        </Router>
      </div>
    </div>
  );
}

export default App;

