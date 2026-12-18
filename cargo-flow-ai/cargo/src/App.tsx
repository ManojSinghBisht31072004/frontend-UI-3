import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ToastContainer } from '@/components/ToastContainer';
import { AppProvider } from '@/context/AppContext';
import { ActivityLogsPage } from '@/pages/ActivityLogsPage';
import { AIAssistantPage } from '@/pages/AIAssistantPage';
import { AutomationPage } from '@/pages/AutomationPage';
import { DocumentsPage } from '@/pages/DocumentsPage';
import { LandingPage } from '@/pages/LandingPage';
import { OverviewPage } from '@/pages/OverviewPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ShipmentsPage } from '@/pages/ShipmentsPage';
import { WorkflowBuilderPage } from '@/pages/WorkflowBuilderPage';

function WorkspaceShell() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          {/* Public Marketing Homepage */}
          <Route path="/" element={<LandingPage />} />

          {/* Logged-In Operations Workspace */}
          <Route element={<WorkspaceShell />}>
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/shipments" element={<ShipmentsPage />} />
            <Route path="/automation" element={<AutomationPage />} />
            <Route path="/workflows" element={<WorkflowBuilderPage />} />
            <Route path="/assistant" element={<AIAssistantPage />} />
            <Route path="/activity" element={<ActivityLogsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </AppProvider>
    </BrowserRouter>
  );
}
