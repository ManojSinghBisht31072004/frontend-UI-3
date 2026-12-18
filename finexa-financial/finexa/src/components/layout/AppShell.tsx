import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  ChevronDown,
  Globe,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useFinexaStore } from '@/hooks/useFinexaStore';
import { UserRole } from '@/types/finance';

const NAV_ITEMS = [
  { label: 'Overview', to: '/app/overview', icon: LayoutDashboard },
  { label: 'Money Movement', to: '/app/transactions', icon: ArrowLeftRight },
  { label: 'Customers', to: '/app/customers', icon: Users },
  { label: 'Security & Governance', to: '/app/security', icon: ShieldCheck },
  { label: 'Platform & Settings', to: '/app/settings', icon: Settings },
];

const ROLES: UserRole[] = [
  'Administrator',
  'Finance Manager',
  'Operations Analyst',
  'Read-only Viewer',
];

export function AppShell() {
  const navigate = useNavigate();
  const {
    role,
    setRole,
    globalSearch,
    setGlobalSearch,
    notifications,
    markAllNotificationsRead,
    toasts,
    dismissToast,
  } = useFinexaStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate('/app/transactions');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-sidebar text-slate-200 lg:flex">
        <div>
          <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
            <Link to="/" className="flex items-center gap-2 focus-visible:outline-none">
              <img src="/images/finexa-logo-dark.svg" alt="Finexa" className="h-7 w-auto" />
            </Link>
          </div>

          <nav className="space-y-1 p-3" aria-label="Primary Sidebar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-300 hover:bg-sidebar-hover hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-sidebar-border p-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-sidebar-hover hover:text-white"
          >
            <Globe className="h-4 w-4 shrink-0" />
            <span>View Public Landing</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setRoleMenuOpen((v) => !v)}
              className="flex w-full items-center justify-between rounded-lg bg-sidebar-hover px-3 py-2.5 text-left hover:bg-slate-800/80"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/avatar-manoj.svg"
                  alt="Manoj Kumar"
                  className="h-8 w-8 rounded-full shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">Manoj Kumar</p>
                  <p className="truncate text-[11px] text-slate-400">{role}</p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            </button>

            {roleMenuOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 rounded-lg border border-slate-700 bg-slate-900 p-1.5 shadow-xl z-40">
                <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Switch Simulated Role
                </p>
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRole(r);
                      setRoleMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs ${
                      r === role
                        ? 'bg-brand-600 text-white font-medium'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{r}</span>
                  </button>
                ))}
                <div className="my-1 border-t border-slate-800" />
                <button
                  type="button"
                  onClick={() => {
                    setRoleMenuOpen(false);
                    navigate('/login');
                  }}
                  className="w-full rounded-md px-2.5 py-1.5 text-left text-xs text-slate-300 hover:bg-slate-800"
                >
                  Open Auth Flow Demo
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-64 flex-col justify-between bg-sidebar p-4 text-slate-200">
            <div>
              <div className="flex items-center justify-between pb-4">
                <img src="/images/finexa-logo-dark.svg" alt="Finexa" className="h-7 w-auto" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation"
                  className="rounded-lg p-1 text-slate-400 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                          isActive
                            ? 'bg-brand-600 text-white'
                            : 'text-slate-300 hover:bg-sidebar-hover'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
            <div className="border-t border-sidebar-border pt-3">
              <p className="mb-1.5 text-[11px] text-slate-400">Active Role: {role}</p>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col pb-16 lg:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search transactions, customers, accounts..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              variant="primary"
              size="sm"
              disabled={role === 'Read-only Viewer'}
              onClick={() => navigate('/app/transactions?tab=payments&action=new')}
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New Payment</span>
            </Button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 font-mono text-[10px] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-xl z-40">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-display text-xs font-semibold text-slate-900">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-medium text-brand-600 hover:text-brand-700"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 space-y-2">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate(n.targetPath);
                        }}
                        className={`w-full rounded-lg p-2.5 text-left transition-colors hover:bg-slate-50 ${
                          n.read ? 'opacity-70' : 'bg-slate-50/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-900">{n.title}</span>
                          <span className="text-[10px] text-slate-400 shrink-0">{n.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{n.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('/app/settings?tab=architecture')}
              aria-label="Architecture and documentation"
              title="Frontend Architecture & QA Blueprint"
              className="hidden sm:inline-flex rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white py-1.5 lg:hidden"
      >
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
                  isActive ? 'text-brand-600' : 'text-slate-500'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-[70px]">{item.label.split(' ')[0]}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div className="fixed bottom-20 right-4 z-50 space-y-2 lg:bottom-5">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
            >
              <span>{t.title}</span>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="text-slate-400 hover:text-white"
                aria-label="Dismiss message"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
