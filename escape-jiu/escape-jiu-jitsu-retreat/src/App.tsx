import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { HomePage } from '@/src/pages/HomePage';
import { BaliRetreatPage } from '@/src/pages/BaliRetreatPage';
import { ExperiencePage } from '@/src/pages/ExperiencePage';
import { PackagesPage } from '@/src/pages/PackagesPage';
import { ItineraryPage } from '@/src/pages/ItineraryPage';
import { HostsPage } from '@/src/pages/HostsPage';
import { FaqPage } from '@/src/pages/FaqPage';
import { WaitlistPage } from '@/src/pages/WaitlistPage';
import { BookingPage } from '@/src/pages/BookingPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { LegalPage } from '@/src/pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#F9F7F3] text-[#1D1C19]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bali-retreat" element={<BaliRetreatPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/itinerary" element={<ItineraryPage />} />
            <Route path="/hosts" element={<HostsPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/waitlist" element={<WaitlistPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
