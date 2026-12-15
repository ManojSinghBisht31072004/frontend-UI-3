import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileStickyCta } from '@/components/MobileStickyCta';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { WhyGraceWellPage } from '@/pages/WhyGraceWellPage';
import { ContactPage } from '@/pages/ContactPage';
import { AssessmentPage } from '@/pages/AssessmentPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function AppLayout() {
  useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col bg-ivory-100 text-pine-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory-50"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/why-gracewell" element={<WhyGraceWellPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/request-assessment" element={<AssessmentPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <MobileStickyCta />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
