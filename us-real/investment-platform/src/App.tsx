import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/hooks/useAuth';
import { PortfolioProvider } from '@/hooks/usePortfolio';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { HomePage } from '@/pages/HomePage';
import { LoginPage, SignUpPage } from '@/pages/AuthPages';
import { PublicPropertiesPage } from '@/pages/PublicPropertiesPage';
import { PropertyDetailPage } from '@/pages/PropertyDetailPage';
import { DashboardOverviewPage } from '@/pages/dashboard/DashboardOverviewPage';
import { WorkspacePropertiesPage } from '@/pages/dashboard/WorkspacePropertiesPage';
import { DealAnalysisStudioPage } from '@/pages/dashboard/DealAnalysisStudioPage';
import { MarketInsightsPage } from '@/pages/dashboard/MarketInsightsPage';
import { SettingsPage } from '@/pages/dashboard/SettingsPage';

export default function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Marketing & Discovery Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PublicPropertiesPage />} />
            <Route path="/properties/:id" element={<PropertyDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />

            {/* Protected Investor Workspace Routes */}
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <DashboardOverviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/properties"
              element={
                <ProtectedRoute>
                  <WorkspacePropertiesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/properties/:id"
              element={
                <ProtectedRoute>
                  <PropertyDetailPage insideDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/analysis"
              element={
                <ProtectedRoute>
                  <DealAnalysisStudioPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/market-insights"
              element={
                <ProtectedRoute>
                  <MarketInsightsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </PortfolioProvider>
    </AuthProvider>
  );
}
