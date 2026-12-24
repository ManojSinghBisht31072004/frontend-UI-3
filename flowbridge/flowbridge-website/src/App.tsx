import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CookieConsent } from './components/CookieConsent';
import { ToastNotification } from './components/ToastNotification';
import { HomePage } from './pages/HomePage';
import { ApplicationFormPage } from './pages/ApplicationFormPage';
import { SubmissionStatusPage } from './pages/SubmissionStatusPage';
import { PaymentPreviewPage } from './pages/PaymentPreviewPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { AdminOverviewPage } from './pages/AdminOverviewPage';
import { AdminApplicationsPage } from './pages/AdminApplicationsPage';
import { AdminPaymentsPage } from './pages/AdminPaymentsPage';
import { AdminIntegrationsPage } from './pages/AdminIntegrationsPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { LoginPage } from './pages/LoginPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage, PrivacyRequestsPage } from './pages/LegalPages';

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/apply" element={<ApplicationFormPage />} />
          <Route path="/status/:ref" element={<SubmissionStatusPage />} />
          <Route path="/status" element={<Navigate to="/status/FB-2026-8941" replace />} />
          <Route path="/payments/preview" element={<PaymentPreviewPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal/privacy" element={<LegalPage documentType="privacy" />} />
          <Route path="/legal/terms" element={<LegalPage documentType="terms" />} />
          <Route path="/privacy-requests" element={<PrivacyRequestsPage />} />

          {/* Customer Portal */}
          <Route path="/dashboard" element={<UserDashboardPage section="overview" />} />
          <Route
            path="/dashboard/applications"
            element={<UserDashboardPage section="applications" />}
          />
          <Route path="/dashboard/payments" element={<UserDashboardPage section="payments" />} />
          <Route path="/dashboard/account" element={<UserDashboardPage section="account" />} />

          {/* Admin Console */}
          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/applications" element={<AdminApplicationsPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/integrations" element={<AdminIntegrationsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CookieConsent />
        <ToastNotification />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
