import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { InventoryProvider } from './context/InventoryContext';
import { InventorySectionPage } from './pages/InventorySectionPage';
import { OverviewPage } from './pages/OverviewPage';
import { SalesDemandPage } from './pages/SalesDemandPage';
import { SupplyChainPage } from './pages/SupplyChainPage';
import { SystemPage } from './pages/SystemPage';
import { WebsiteHomePage } from './pages/WebsiteHomePage';

export default function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <Routes>
          {/* Complete POLYTRACK Website (matches reference design) */}
          <Route path="/" element={<WebsiteHomePage />} />
          <Route path="/home" element={<WebsiteHomePage />} />

          {/* Streamlined Emerald Luxe Console */}
          <Route
            path="/overview"
            element={
              <AppShell>
                <OverviewPage />
              </AppShell>
            }
          />
          <Route
            path="/inventory"
            element={
              <AppShell>
                <InventorySectionPage />
              </AppShell>
            }
          />
          <Route
            path="/supply-chain"
            element={
              <AppShell>
                <SupplyChainPage />
              </AppShell>
            }
          />
          <Route
            path="/sales-demand"
            element={
              <AppShell>
                <SalesDemandPage />
              </AppShell>
            }
          />
          <Route
            path="/system"
            element={
              <AppShell>
                <SystemPage />
              </AppShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </InventoryProvider>
  );
}
