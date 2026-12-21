/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/src/components/Footer';
import { Header } from '@/src/components/Header';
import { MobileBottomNav } from '@/src/components/MobileBottomNav';
import { MyNightProvider } from '@/src/hooks/useMyNight';
import { ArtistDetailPage } from '@/src/pages/ArtistDetailPage';
import { HomePage } from '@/src/pages/HomePage';
import { InfoPage } from '@/src/pages/InfoPage';
import { LineupPage } from '@/src/pages/LineupPage';
import { MyNightPage } from '@/src/pages/MyNightPage';
import { TicketsPage } from '@/src/pages/TicketsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MyNightProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#0B0C0E] text-[#F4F5F7]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/lineup" element={<LineupPage />} />
              <Route path="/artists/:slug" element={<ArtistDetailPage />} />
              <Route path="/my-night" element={<MyNightPage />} />
              <Route path="/tickets" element={<TicketsPage />} />
              <Route path="/info" element={<InfoPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
        </div>
      </BrowserRouter>
    </MyNightProvider>
  );
}
