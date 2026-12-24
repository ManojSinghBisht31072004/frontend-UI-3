import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, FileText, LayoutDashboard, Menu, Shield, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAppContext } from '../context/AppContext';

const USER_NAV = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, match: (p: string) => p === '/dashboard' },
  {
    label: 'Applications',
    to: '/dashboard/applications',
    icon: FileText,
    match: (p: string) => p.startsWith('/dashboard/applications'),
  },
  {
    label: 'Payments',
    to: '/dashboard/payments',
    icon: CreditCard,
    match: (p: string) => p.startsWith('/dashboard/payments'),
  },
  {
    label: 'Account & Privacy',
    to: '/dashboard/account',
    icon: Shield,
    match: (p: string) => p.startsWith('/dashboard/account'),
  },
];

interface UserLayoutProps {
  title: string;
  subtitle?: string;
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export function UserLayout({ title, subtitle, headerAction, children }: UserLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { activeUser } = useAppContext();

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

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Customer portal navigation">
          <p className="px-3 mb-2 text-xs font-medium text-[#78695F]">Applicant Portal</p>
          {USER_NAV.map((item) => {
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

        <div className="border-t border-[#EFE3D8] p-4 space-y-3">
          <div className="px-3">
            <p className="text-sm font-semibold text-[#1F1A17] truncate">{activeUser.fullName}</p>
            <p className="text-xs text-[#66584F] truncate">{activeUser.email}</p>
          </div>
          <div className="space-y-1">
            <Link
              to="/admin"
              className="flex items-center rounded-md px-3 py-2 text-sm text-[#4D423A] hover:bg-[#FCF8F4] hover:text-[#1F1A17] transition-colors"
            >
              Switch to Admin Console
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[#66584F] hover:bg-[#FCF8F4] hover:text-[#1F1A17] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Website</span>
            </Link>
          </div>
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
