import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  CreditCard,
  FileText,
  GitBranch,
  LayoutDashboard,
  Menu,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, match: (p: string) => p === '/admin' },
  {
    label: 'Applications',
    to: '/admin/applications',
    icon: FileText,
    match: (p: string) => p.startsWith('/admin/applications'),
  },
  {
    label: 'Payments',
    to: '/admin/payments',
    icon: CreditCard,
    match: (p: string) => p.startsWith('/admin/payments'),
  },
  {
    label: 'Integrations',
    to: '/admin/integrations',
    icon: GitBranch,
    match: (p: string) => p.startsWith('/admin/integrations'),
  },
  {
    label: 'Settings',
    to: '/admin/settings',
    icon: Settings,
    match: (p: string) => p.startsWith('/admin/settings'),
  },
];

interface AdminLayoutProps {
  title: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function AdminLayout({ title, subtitle, headerAction, children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#FCF8F4] flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#1F1A17]/35 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-[#E7DBD1] bg-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#EFE3D8] px-5">
          <BrandLogo to="/" />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-md p-1.5 text-[#66584F] hover:bg-[#FCF8F4] cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Admin navigation">
          <p className="px-3 mb-2 text-xs font-medium text-[#78695F]">Operations Console</p>
          {ADMIN_NAV.map((item) => {
            const active = item.match(location.pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#F6ECE4] text-[#C4683F]'
                    : 'text-[#4D423A] hover:bg-[#FCF8F4] hover:text-[#1F1A17]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#EFE3D8] p-4 space-y-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#4D423A] hover:bg-[#FCF8F4] hover:text-[#1F1A17] transition-colors"
          >
            <span>Switch to Customer Portal</span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#66584F] hover:bg-[#FCF8F4] hover:text-[#1F1A17] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-[#E7DBD1] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1F1A17] hover:bg-[#FCF8F4] cursor-pointer"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-[#1F1A17] truncate">{title}</h1>
              {subtitle && (
                <p className="hidden sm:block text-xs text-[#66584F] truncate">{subtitle}</p>
              )}
            </div>
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
