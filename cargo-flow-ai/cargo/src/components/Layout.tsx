import React, { useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  Bell,
  ChevronDown,
  FileText,
  GitBranch,
  LayoutGrid,
  Menu,
  MessageSquare,
  RotateCcw,
  Search,
  Settings,
  Truck,
  Workflow,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';

const SIDEBAR_ITEMS = [
  { label: 'Overview', path: '/overview', icon: LayoutGrid },
  { label: 'Documents', path: '/documents', icon: FileText },
  { label: 'Shipments', path: '/shipments', icon: Truck },
  { label: 'Automations', path: '/automation', icon: Workflow },
  { label: 'Workflow Builder', path: '/workflows', icon: GitBranch },
  { label: 'AI Assistant', path: '/assistant', icon: MessageSquare },
  { label: 'Activity', path: '/activity', icon: Activity },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    documents,
    shipments,
    globalSearch,
    setGlobalSearch,
    resetAllDemoData,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const currentNavLabel =
    SIDEBAR_ITEMS.find((i) => i.path === pathname)?.label || 'Workspace';

  const pendingAlerts = useMemo(() => {
    const docAlerts = documents
      .filter((d) => d.validationStatus === 'Needs Review')
      .map((d) => ({
        id: d.id,
        title: d.fileName,
        detail: `${d.documentType} · ${d.overallConfidence}% confidence`,
        route: '/documents',
      }));
    const shipmentAlerts = shipments
      .filter((s) => s.exceptions.length > 0)
      .slice(0, 3)
      .map((s) => ({
        id: s.id,
        title: `${s.reference} (${s.customer})`,
        detail: s.exceptions[0],
        route: '/shipments',
      }));
    return [...docAlerts, ...shipmentAlerts];
  }, [documents, shipments]);

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const matchedShipments = shipments
      .filter(
        (s) =>
          s.reference.toLowerCase().includes(q) ||
          s.customer.toLowerCase().includes(q) ||
          s.carrier.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((s) => ({
        id: s.id,
        label: `${s.reference} — ${s.customer}`,
        sub: `${s.originCode} → ${s.destinationCode} · ${s.status}`,
        route: '/shipments',
      }));

    const matchedDocs = documents
      .filter(
        (d) =>
          d.fileName.toLowerCase().includes(q) ||
          d.documentType.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((d) => ({
        id: d.id,
        label: d.fileName,
        sub: `${d.documentType} · ${d.validationStatus}`,
        route: '/documents',
      }));

    return [...matchedShipments, ...matchedDocs];
  }, [documents, globalSearch, shipments]);

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#1A1B4B] via-[#25276E] to-[#312E81] text-indigo-100 select-none">
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between px-4 border-b border-white/10">
        <Link
          to="/overview"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <img
            src="/images/cargoflow-logo.svg"
            alt="CargoFlow AI"
            className="h-7 w-7 rounded-md shrink-0 bg-white/10 p-0.5"
          />
          <span>{APP_CONFIG.appName}</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden rounded p-1 text-indigo-200 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 8 Clean Navigation Items */}
      <nav aria-label="Workspace Navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#3B82F6] text-white shadow-sm'
                    : 'text-indigo-100/85 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-indigo-200/80'
                    }`}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Links */}
      <div className="border-t border-white/10 p-3 space-y-2">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium text-indigo-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Public Website</span>
        </Link>

        <div className="flex items-center gap-2.5 px-3 py-1.5">
          <img
            src={APP_CONFIG.user.avatarUrl}
            alt={APP_CONFIG.user.name}
            className="h-8 w-8 rounded-full border border-white/25 bg-white shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-white truncate">
              {APP_CONFIG.user.name}
            </p>
            <p className="text-[11px] text-indigo-200/80 truncate">
              {APP_CONFIG.user.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#172033]">
      {/* Fixed Indigo-Blue Sidebar (~230px) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-[230px] lg:flex-col">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#172033]/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[240px] transform transition-transform duration-150 lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {renderSidebarContent()}
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[230px] bg-[#F8FAFC]">
        {/* Crisp White Top Header */}
        <header className="sticky top-0 z-20 h-14 bg-white border-b border-[#E8EAF0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-md p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033]"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <span className="hidden sm:inline text-xs font-medium text-[#64748B] whitespace-nowrap">
              Workspace / <span className="font-semibold text-[#172033]">{currentNavLabel}</span>
            </span>

            {/* Global Search */}
            <div className="relative flex-1 max-w-xs sm:ml-4">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search shipments or documents..."
                className="w-full rounded-lg border border-[#E8EAF0] bg-[#F8FAFC] pl-8 pr-2.5 py-1.5 text-xs text-[#172033] placeholder:text-[#64748B] focus:border-[#3B82F6] focus:bg-white focus:outline-none transition-colors"
              />
              {searchFocused && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 rounded-lg border border-[#E8EAF0] bg-white shadow-lg overflow-hidden z-40">
                  <div className="px-3 py-1.5 bg-[#F8FAFC] border-b border-[#E8EAF0] text-[11px] font-medium text-[#64748B]">
                    Matches
                  </div>
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onMouseDown={() => {
                        navigate(item.route);
                        setSearchFocused(false);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-[#F8FAFC] border-b border-[#E8EAF0] last:border-b-0 transition-colors"
                    >
                      <p className="text-xs font-medium text-[#172033] truncate">{item.label}</p>
                      <p className="text-[11px] text-[#64748B] truncate">{item.sub}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-block text-[11px] font-medium text-[#64748B] px-2.5 py-1 rounded-md border border-[#E8EAF0] bg-[#F8FAFC] whitespace-nowrap">
              Sample demo data
            </span>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((prev) => !prev);
                  setProfileMenuOpen(false);
                }}
                aria-label="Open notifications"
                className="relative rounded-lg p-1.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033] transition-colors cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {pendingAlerts.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#3B82F6] px-1 text-[10px] font-semibold text-white tabular-nums">
                    {pendingAlerts.length}
                  </span>
                )}
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-76 rounded-lg border border-[#E8EAF0] bg-white shadow-lg z-40 overflow-hidden">
                  <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-[#E8EAF0] bg-[#F8FAFC]">
                    <p className="text-xs font-semibold text-[#172033]">Pending Items</p>
                    <span className="text-[11px] text-[#64748B] tabular-nums">
                      {pendingAlerts.length}
                    </span>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-[#E8EAF0]">
                    {pendingAlerts.length === 0 ? (
                      <p className="px-4 py-6 text-center text-xs text-[#64748B]">
                        No open exceptions or review tasks.
                      </p>
                    ) : (
                      pendingAlerts.map((alert) => (
                        <button
                          key={alert.id}
                          type="button"
                          onClick={() => {
                            navigate(alert.route);
                            setNotificationsOpen(false);
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-[#F8FAFC] transition-colors"
                        >
                          <p className="text-xs font-medium text-[#172033] truncate">
                            {alert.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#64748B] truncate">
                            {alert.detail}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((prev) => !prev);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-1.5 rounded-lg py-1 px-2 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
              >
                <img
                  src={APP_CONFIG.user.avatarUrl}
                  alt={APP_CONFIG.user.name}
                  className="h-6 w-6 rounded-full border border-[#E8EAF0] bg-white shrink-0"
                />
                <span className="hidden sm:inline text-xs font-medium text-[#172033] whitespace-nowrap">
                  {APP_CONFIG.user.name}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-lg border border-[#E8EAF0] bg-white shadow-lg z-40 py-1">
                  <div className="px-3 py-2 border-b border-[#E8EAF0]">
                    <p className="text-xs font-semibold text-[#172033]">{APP_CONFIG.user.name}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{APP_CONFIG.user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('/settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#172033] hover:bg-[#F8FAFC] text-left"
                  >
                    <Settings className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Settings & Integrations</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetAllDemoData();
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#172033] hover:bg-[#F8FAFC] text-left"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#64748B]" />
                    <span>Reset Demo Data</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 p-5 sm:p-7 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
