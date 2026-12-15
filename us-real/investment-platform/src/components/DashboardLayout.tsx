import { ReactNode, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Calculator,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Plus,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { APP_CONFIG } from '@/config';

export interface WorkspaceTab {
  id: string;
  label: string;
}

interface DashboardLayoutProps {
  title: string;
  breadcrumb: string;
  tabs?: WorkspaceTab[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  children: ReactNode;
}

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', to: '/app', end: true, icon: LayoutDashboard },
  { label: 'Properties', to: '/app/properties', end: false, icon: Building2 },
  { label: 'AI Analysis', to: '/app/analysis', end: false, icon: Calculator },
  { label: 'Market Insights', to: '/app/market-insights', end: false, icon: TrendingUp },
  { label: 'Settings', to: '/app/settings', end: false, icon: Settings },
];

export function DashboardLayout({
  title,
  breadcrumb,
  tabs,
  activeTab,
  onTabChange,
  primaryAction,
  children,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B1120] border-r border-slate-800 text-slate-200">
        <div className="flex h-16 items-center gap-2.5 px-6 border-b border-slate-800/80">
          <Link to="/" className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0">
            <img src="/images/logo-crestline.svg" alt="Crestline" className="h-7 w-7" />
            <span className="font-display text-lg font-bold tracking-tight">Crestline</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#162038] text-[#F5B731]'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4 space-y-3">
          <div className="rounded-lg bg-[#10182C] px-3.5 py-3">
            <div className="text-sm font-medium text-white truncate">{user?.name}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
            <div className="mt-1.5 text-xs text-[#F5B731]">
              {user?.authMode === 'supabase-configured' ? 'Supabase Auth' : 'Demo Local Session'}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/60 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col bg-[#0B1120] text-slate-200">
            <div className="flex h-16 items-center justify-between px-5 border-b border-slate-800">
              <Link to="/" className="flex items-center gap-2 text-white">
                <img src="/images/logo-crestline.svg" alt="Crestline" className="h-7 w-7" />
                <span className="font-display text-lg font-bold">Crestline</span>
              </Link>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg p-1.5 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#162038] text-[#F5B731]'
                          : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
            <div className="border-t border-slate-800 p-4">
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open navigation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="text-xs text-slate-500 truncate">{breadcrumb}</div>
                <h1 className="font-display text-lg font-bold text-slate-900 truncate">
                  {title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {primaryAction ? (
                <button
                  type="button"
                  onClick={primaryAction.onClick}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-[#F5B731]" />
                  {primaryAction.label}
                </button>
              ) : (
                <Link
                  to="/app/analysis"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5 text-[#F5B731]" />
                  New Analysis
                </Link>
              )}
            </div>
          </div>

          {tabs && tabs.length > 0 && onTabChange && (
            <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 px-4 sm:px-6 lg:px-8 bg-slate-50/60">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    className={`relative border-b-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[#F5B731] text-slate-900'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        <div className="border-b border-amber-200/70 bg-amber-50/70 px-4 py-2 text-xs text-amber-950 sm:px-6 lg:px-8">
          {APP_CONFIG.sampleDataNotice}
        </div>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
