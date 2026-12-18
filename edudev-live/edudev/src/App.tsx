import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from '@/hooks/useAppState';
import { HomePage } from '@/pages/HomePage';
import { CourseDetailPage } from '@/pages/CourseDetailPage';
import { StudentPortalPage } from '@/pages/StudentPortalPage';
import { ParentPortalPage } from '@/pages/ParentPortalPage';
import { TutorPortalPage } from '@/pages/TutorPortalPage';
import { SearchModal } from '@/components/SearchModal';
import { StripeCheckoutModal } from '@/components/StripeCheckoutModal';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutState, setCheckoutState] = useState<{ open: boolean; mode: 'trial' | 'pass' }>({
    open: false,
    mode: 'pass',
  });

  const openSearch = () => setSearchOpen(true);
  const openCheckout = (mode: 'trial' | 'pass') => setCheckoutState({ open: true, mode });

  return (
    <AppStateProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<HomePage onOpenSearch={openSearch} onOpenCheckout={openCheckout} />}
          />
          <Route
            path="/courses/:slug"
            element={<CourseDetailPage onOpenSearch={openSearch} onOpenCheckout={openCheckout} />}
          />
          <Route path="/student" element={<StudentPortalPage onOpenSearch={openSearch} />} />
          <Route
            path="/parent"
            element={<ParentPortalPage onOpenSearch={openSearch} onOpenCheckout={openCheckout} />}
          />
          <Route path="/tutor" element={<TutorPortalPage onOpenSearch={openSearch} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
        <StripeCheckoutModal
          open={checkoutState.open}
          defaultMode={checkoutState.mode}
          onClose={() => setCheckoutState((prev) => ({ ...prev, open: false }))}
        />
      </BrowserRouter>
    </AppStateProvider>
  );
}
