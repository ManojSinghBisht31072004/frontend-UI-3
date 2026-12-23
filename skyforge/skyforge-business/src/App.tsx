import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { BackToTop } from '@/src/components/BackToTop';
import { LegalModal } from '@/src/components/LegalModal';
import { HomePage } from '@/src/pages/HomePage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { ApproachPage } from '@/src/pages/ApproachPage';
import { ContactPage } from '@/src/pages/ContactPage';
import type { LegalDocType } from '@/src/types';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-[#101827]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/approach" element={<ApproachPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer onOpenLegal={setLegalDoc} />
          <BackToTop />
          <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
