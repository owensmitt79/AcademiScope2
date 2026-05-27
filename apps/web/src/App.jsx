import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { DoctorAuthProvider } from '@/contexts/DoctorAuthContext.jsx';
import { ConsultantProvider } from '@/contexts/ConsultantProvider.jsx';

// Public Pages Only
import HomePage from '@/pages/HomePage.jsx';
import EmergencyPage from '@/pages/EmergencyPage.jsx';
import ServicesPage from '@/pages/ServicesPage.jsx';
import CoverageMapPage from '@/pages/CoverageMapPage.jsx';
import FirstAidPage from '@/pages/FirstAidPage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';

import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ConsultantBar from '@/components/ConsultantBar.jsx';

function App() {
  return (
    <AuthProvider>
      <DoctorAuthProvider>
        <ConsultantProvider>
          <Router>
            <ScrollToTop />
            <Header />
            <Routes>
              {/* Public Routes - No Backend Required */}
              <Route path="/" element={<HomePage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/coverage" element={<CoverageMapPage />} />
              <Route path="/firstaid" element={<FirstAidPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              
              {/* Fallback - All other routes redirect to home */}
              <Route path="*" element={<HomePage />} />
            </Routes>
            <Footer />
            <ConsultantBar />
            <Toaster position="top-center" richColors />
          </Router>
        </ConsultantProvider>
      </DoctorAuthProvider>
    </AuthProvider>
  );
}

export default App;