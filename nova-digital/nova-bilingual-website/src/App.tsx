import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { LanguageProvider } from '@/hooks/useLanguage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ServicesPage } from '@/pages/ServicesPage';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';

  // Scroll to top when changing pages (NOT when toggling language on the same route).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [normalizedPath]);

  return null;
}

function AppShell() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#495568]">
      <ScrollToTopOnRouteChange />
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Default routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Multilingual SEO-friendly URL prefixes */}
          <Route path="/en" element={<HomePage />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/services" element={<ServicesPage />} />
          <Route path="/en/projects" element={<ProjectsPage />} />
          <Route path="/en/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/en/contact" element={<ContactPage />} />

          <Route path="/ar" element={<HomePage />} />
          <Route path="/ar/about" element={<AboutPage />} />
          <Route path="/ar/services" element={<ServicesPage />} />
          <Route path="/ar/projects" element={<ProjectsPage />} />
          <Route path="/ar/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/ar/contact" element={<ContactPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </BrowserRouter>
  );
}
