// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Register from './pages/Register';
import Schedule from './pages/Schedule';
import AdminDashboard from './pages/AdminDashboard';
import { getStoredData } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedClinicId, setSelectedClinicId] = useState('');
  
  // Database states synchronized with localStorage
  const [db, setDb] = useState({
    clinics: [],
    doctors: [],
    registrations: []
  });

  // Load data on start
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const data = getStoredData();
    setDb(data);
  };

  // Helper to handle doctor booking link
  const handleBookDoctor = (clinicId, doctorId) => {
    setSelectedClinicId(clinicId);
    // Directly prefill the clinic and doctor IDs
    // We pass these as states to Register.jsx
  };

  // Handle rendering of current active page state
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            clinicsData={db.clinics}
            registrationsData={db.registrations}
          />
        );
      case 'services':
        return (
          <Services 
            setCurrentPage={setCurrentPage} 
            setSelectedClinicId={setSelectedClinicId}
            clinicsData={db.clinics}
            doctorsData={db.doctors}
          />
        );
      case 'register':
        return (
          <Register 
            setCurrentPage={setCurrentPage} 
            selectedClinicId={selectedClinicId}
            setSelectedClinicId={setSelectedClinicId}
            clinicsData={db.clinics}
            doctorsData={db.doctors}
            onRefreshData={refreshData}
          />
        );
      case 'schedule':
        return (
          <Schedule 
            setCurrentPage={setCurrentPage} 
            setSelectedClinicId={setSelectedClinicId}
            clinicsData={db.clinics}
            doctorsData={db.doctors}
            onBookDoctor={handleBookDoctor}
          />
        );
      case 'admin':
        return (
          <AdminDashboard 
            clinicsData={db.clinics}
            doctorsData={db.doctors}
            registrationsData={db.registrations}
            onRefreshData={refreshData}
          />
        );
      default:
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            clinicsData={db.clinics}
            registrationsData={db.registrations}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Shared Navigation */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Main Content Area */}
      <main className="main-content">
        {renderPageContent()}
      </main>

      {/* Shared Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
