import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Boxes,
  ChevronRight,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { ROLES } from '../data/warehouses';
import type { UserRole } from '../types/inventory';

interface NavSection {
  label: string;
  to: string;
  icon: React.FC<{ className?: string }>;
  matchPrefixes: string[];
}

/** Streamlined 5-item left sidebar per UX spec */
const SIDEBAR_SECTIONS: NavSection[] = [
  {
    label: 'Overview',
    to: '/overview',
    icon: LayoutDashboard,
    matchPrefixes: ['/overview'],
  },
  {
    label: 'Inventory',
    to: '/inventory',
    icon: Boxes,
    matchPrefixes: ['/inventory'],
  },
  {
    label: 'Supply Chain',
    to: '/supply-chain',
    icon: Truck,
    matchPrefixes: ['/supply-chain'],
  },
  {
    label: 'Sales & Demand',
    to: '/sales-demand',
    icon: BarChart3,
    matchPrefixes: ['/sales-demand'],
  },
  {
    label: 'System',
    to: '/system',
    icon: Settings,
    matchPrefixes: ['/system'],
  },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    role,
    roleMeta,
    setRole,
    globalSearch,
    setGlobalSearch,
    selectedTimeframe,
    setSelectedTimeframe,
    toasts,
    dismissToast,
  } = useInventory();

  const isSectionActive = (section: NavSection) => {
    return section.matchPrefixes.some((p) => location.pathname.startsWith(p));
  };

  return (
    <div className="flex min-h-screen bg-[#F7F8F3] text-[#252D29]">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0D2B24]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Deep Forest Green Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[252px] flex-col bg-[#123C32] text-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand lockup */}
        <div className="flex h-20 items-center justify-between px-5">
          <Link
            to="/"
            className="flex items-center gap-3 whitespace-nowrap"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src="/images/polytrack-mark.svg"
              alt="POLYTRACK logo"
              className="h-9 w-9 shrink-0 rounded-xl ring-1 ring-white/15"
              referrerPolicy="no-referrer"
            />
            <span className="text-[17px] font-extrabold tracking-[0.07em] text-white">
              POLYTRACK
            </span>
          </Link>
          <button
            type="button"
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items (5 max) */}
        <nav className="mt-2 flex-1 space-y-1.5 px-3">
          {SIDEBAR_SECTIONS.map((section) => {
            const Icon = section.icon;
            const active = isSectionActive(section);
            return (
              <Link
                key={section.to}
                to={section.to}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-[#C8ED70] text-[#123C32] shadow-sm'
                    : 'text-[#DCE5DF] hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      active ? 'text-[#123C32]' : 'text-[#9CB3A8] group-hover:text-white'
                    }`}
                  />
                  {section.label}
                </span>
                {active && <ChevronRight className="h-4 w-4 text-[#123C32]/70" />}
              </Link>
            );
          })}

          <div className="pt-5">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-[#DCE5DF] transition-colors hover:bg-white/12 hover:text-white"
            >
              <Smartphone className="h-[18px] w-[18px] shrink-0 text-[#C8ED70]" />
              <span className="whitespace-nowrap">Website Home</span>
            </Link>
          </div>
        </nav>

        {/* Bottom Role Preview Switcher */}
        <div className="border-t border-white/10 p-4">
          <div className="mb-2 flex items-center gap-2.5">
            <img
              src="/images/avatar-executive.svg"
              alt="User profile"
              className="h-9 w-9 shrink-0 rounded-full ring-2 ring-[#C8ED70]/40"
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-white">
                {roleMeta.shortLabel}
              </div>
              <div className="truncate text-[11px] text-[#9CB3A8]">
                {roleMeta.canViewCostAndMargin ? 'Full cost visibility' : 'Cost data restricted'}
              </div>
            </div>
          </div>
          <label className="sr-only" htmlFor="role-switcher">
            Active Role View
          </label>
          <select
            id="role-switcher"
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full rounded-lg border border-white/15 bg-[#0D2B24] px-2.5 py-2 text-xs font-medium text-white outline-none focus:border-[#C8ED70]"
          >
            {ROLES.map((r) => (
              <option key={r.id} value={r.id} className="bg-[#123C32] text-white">
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Floating Pill Top Header */}
        <div className="sticky top-0 z-30 bg-[#F7F8F3]/90 px-4 pt-3 pb-2 backdrop-blur-md sm:px-6 lg:px-8">
          <header className="flex h-14 items-center justify-between gap-4 rounded-full border border-[#E5EAE3] bg-white px-4 shadow-card sm:px-5">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                className="rounded-full p-2 text-[#123C32] hover:bg-[#F0F4EE] lg:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="relative flex-1 sm:w-64 md:w-80">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78847D]" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Search grade, hub, PO or customer..."
                  className="h-9 w-full rounded-full bg-[#F7F8F3] pl-9 pr-4 text-sm text-[#252D29] placeholder:text-[#78847D] outline-none ring-1 ring-transparent transition-all focus:bg-white focus:ring-[#15966B]/40"
                />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <select
                value={selectedTimeframe}
                onChange={(e) =>
                  setSelectedTimeframe(
                    e.target.value as 'Last 7 Days' | 'Last 30 Days' | 'Quarter to Date'
                  )
                }
                aria-label="Reporting period"
                className="hidden h-9 rounded-full border border-[#E5EAE3] bg-white px-3.5 text-xs font-semibold text-[#252D29] outline-none hover:border-[#15966B]/40 sm:block"
              >
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Quarter to Date">Quarter to Date</option>
              </select>

              <Link
                to="/sales-demand?tab=demand"
                className="whitespace-nowrap rounded-full bg-[#123C32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15966B]"
              >
                Log Inquiry
              </Link>
            </div>
          </header>
        </div>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 z-[60] flex max-w-sm flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-floating ${
              t.tone === 'error'
                ? 'border-[#F2C9C6] bg-[#FFF5F4] text-[#9E2E26]'
                : t.tone === 'warning'
                ? 'border-[#F4D9B0] bg-[#FFFBF4] text-[#8E5611]'
                : 'border-[#CFE5D8] bg-[#FFFFFF] text-[#123C32]'
            }`}
          >
            <span>{t.title}</span>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              className="shrink-0 opacity-60 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
