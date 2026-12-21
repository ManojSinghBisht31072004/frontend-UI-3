import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { AboutPage } from './pages/AboutPage';
import { CoffeePage } from './pages/CoffeePage';
import { ContactPage } from './pages/ContactPage';
import { ExportPage } from './pages/ExportPage';
import { HomePage } from './pages/HomePage';
import { ProcessingPage } from './pages/ProcessingPage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-ivory text-ink">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/coffee" element={<CoffeePage />} />
            <Route path="/processing" element={<ProcessingPage />} />
            <Route path="/export" element={<ExportPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
