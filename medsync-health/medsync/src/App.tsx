import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { ToastBanner } from '@/components/ToastBanner';
import { HomePage } from '@/pages/HomePage';
import { PatientDashboardPage } from '@/pages/portal/PatientDashboardPage';
import { DoctorsDirectoryPage } from '@/pages/portal/DoctorsDirectoryPage';
import {
  AppointmentBookingPage,
  AppointmentConfirmationPage,
} from '@/pages/portal/AppointmentBookingPage';
import { MyAppointmentsPage, VideoConsultPreviewPage } from '@/pages/portal/MyAppointmentsPage';
import {
  DocumentUploadPage,
  LabResultsPage,
  MedicalRecordsPage,
  PrescriptionsPage,
} from '@/pages/portal/HealthRecordsPage';
import { InsuranceInfoPage, PaymentHistoryPage } from '@/pages/portal/BillingCoveragePage';
import { PatientIntakeFormPage, PatientSettingsPage } from '@/pages/portal/ProfileIntakePage';
import { AdminOverviewPage } from '@/pages/admin/AdminOverviewPage';
import {
  AdminIntegrationsPage,
  AdminOAuthConfigPage,
  AdminSchedulingConfigPage,
} from '@/pages/admin/IntegrationsAuthPage';
import {
  AdminAlertsPage,
  AdminErrorLogsPage,
  AdminPaymentsPage,
} from '@/pages/admin/PaymentsLogsPage';
import {
  AdminArchitecturePage,
  AdminHandoverPage,
  PublicArchitecturePage,
} from '@/pages/admin/ArchitectureHandoverPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/architecture" element={<PublicArchitecturePage />} />

          {/* Patient Portal Routes (14 screens grouped into 5 clean sidebar sections) */}
          <Route path="/portal" element={<PatientDashboardPage />} />
          <Route path="/portal/doctors" element={<DoctorsDirectoryPage />} />
          <Route path="/portal/doctors/:doctorId" element={<DoctorsDirectoryPage />} />
          <Route path="/portal/book" element={<AppointmentBookingPage />} />
          <Route path="/portal/confirmation" element={<AppointmentConfirmationPage />} />
          <Route path="/portal/appointments" element={<MyAppointmentsPage />} />
          <Route path="/portal/video-consult" element={<VideoConsultPreviewPage />} />
          <Route path="/portal/records" element={<MedicalRecordsPage />} />
          <Route path="/portal/labs" element={<LabResultsPage />} />
          <Route path="/portal/prescriptions" element={<PrescriptionsPage />} />
          <Route path="/portal/documents" element={<DocumentUploadPage />} />
          <Route path="/portal/payments" element={<PaymentHistoryPage />} />
          <Route path="/portal/insurance" element={<InsuranceInfoPage />} />
          <Route path="/portal/settings" element={<PatientSettingsPage />} />
          <Route path="/portal/intake" element={<PatientIntakeFormPage />} />

          {/* Admin Console Routes (4 clean sidebar sections + horizontal tabs) */}
          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/integrations" element={<AdminIntegrationsPage />} />
          <Route path="/admin/scheduling" element={<AdminSchedulingConfigPage />} />
          <Route path="/admin/oauth" element={<AdminOAuthConfigPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/errors" element={<AdminErrorLogsPage />} />
          <Route path="/admin/alerts" element={<AdminAlertsPage />} />
          <Route path="/admin/architecture" element={<AdminArchitecturePage />} />
          <Route path="/admin/handover" element={<AdminHandoverPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastBanner />
      </BrowserRouter>
    </AppProvider>
  );
}
