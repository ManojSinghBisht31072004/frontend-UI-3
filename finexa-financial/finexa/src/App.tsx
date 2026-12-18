import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { FinexaProvider } from '@/hooks/useFinexaStore';
import { AuthPage } from '@/pages/AuthPage';
import { CustomersPage } from '@/pages/CustomersPage';
import { LandingPage } from '@/pages/LandingPage';
import { MoneyMovementPage } from '@/pages/MoneyMovementPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { PlatformSettingsPage } from '@/pages/PlatformSettingsPage';
import { SecurityGovernancePage } from '@/pages/SecurityGovernancePage';

export default function App() {
  return (
    <FinexaProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage />} />

          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="/app/overview" replace />} />
            <Route path="overview" element={<OverviewPage />} />
            <Route path="transactions" element={<MoneyMovementPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="security" element={<SecurityGovernancePage />} />
            <Route path="settings" element={<PlatformSettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </FinexaProvider>
  );
}
