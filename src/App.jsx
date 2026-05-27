import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './utils/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import StudentsPage from './pages/StudentsPage';
import ProfessorsPage from './pages/ProfessorsPage';
import ProfessorSignUpPage from './pages/ProfessorSignUpPage';
import AboutPage from './pages/AboutPage';
import PricingPage from './pages/PricingPage';
import PortfolioPage from './pages/PortfolioPage';
import ResourcesPage from './pages/ResourcesPage';
import TermsPage from './pages/TermsPage';
import PrivacyPage from './pages/PrivacyPage';
import RefundPage from './pages/RefundPage';
import PortalPage from './pages/PortalPage';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="professors" element={<ProfessorsPage />} />
          <Route path="professors/signup" element={<ProfessorSignUpPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="refund" element={<RefundPage />} />
          <Route path="portal" element={<PortalPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
