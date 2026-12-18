import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  ClipboardList,
  CreditCard,
  FolderKanban,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Settings,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useApp } from '@/context/AppContext';
import type { UserRole } from '@/types';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

const ROLE_NAV_ITEMS: Record<UserRole, NavItem[]> = {
  student: [
    { label: 'Overview', to: '/student', icon: LayoutDashboard, end: true },
    { label: 'Practice & Tests', to: '/student/practice', icon: BookOpen },
    { label: 'Results & History', to: '/student/history', icon: ClipboardList },
    { label: 'Plans & Billing', to: '/student/billing', icon: CreditCard },
    { label: 'Settings', to: '/student/settings', icon: Settings },
  ],
  teacher: [
    { label: 'Overview', to: '/teacher', icon: LayoutDashboard, end: true },
    { label: 'Question Bank', to: '/teacher/questions', icon: FolderKanban },
    { label: 'Student Performance', to: '/teacher/performance', icon: BarChart3 },
    { label: 'Settings', to: '/teacher/settings', icon: Settings },
  ],
  admin: [
    { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Curriculum & Tests', to: '/admin/curriculum', icon: BookOpen },
    { label: 'Users & Access', to: '/admin/users', icon: Users },
    { label: 'Plans & Reports', to: '/admin/billing', icon: CreditCard },
    { label: 'Settings', to: '/admin/settings', icon: Shield },
  ],
};

const ROLE_HOME: Record<UserRole, string> = {
  student: '/student',
  teacher: '/teacher',
  admin: '/admin',
};

const ROLE_LABELS: Record<UserRole, string> = {
  student: 'Student',
  teacher: 'Teacher',
  admin: 'Admin',
};

interface WorkspaceLayoutProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const WorkspaceLayout: React.FC<WorkspaceLayoutProps> = ({
  title,
  subtitle,
  actions,
  children,
}) => {
  const { activeRole, currentUser, switchRole, resetDemoData } = useApp();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ROLE_NAV_ITEMS[activeRole];

  const handleRoleSwitch = (role: UserRole) => {
    switchRole(role);
    setMobileMenuOpen(false);
    navigate(ROLE_HOME[role]);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E5E7EB]">
      <div>
        <div className="flex h-16 items-center justify-between px-5 border-b border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <img
              src="/images/brand-mark.svg"
              alt="MockTest Pro logo"
              className="h-7 w-7 shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-base font-bold tracking-tight text-[#172033] whitespace-nowrap">
              {APP_CONFIG.brandName}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1" aria-label="Workspace navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-indigo-50 text-[#4F46E5]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#172033]'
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

      <div className="p-3 border-t border-[#E5E7EB] space-y-3">
        <div className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Demo Role Switcher</span>
            <button
              type="button"
              onClick={resetDemoData}
              title="Reset sample data to defaults"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-[#4F46E5] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg bg-slate-200/70 p-1">
            {(['student', 'teacher', 'admin'] as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSwitch(role)}
                className={`rounded-md py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeRole === role
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                {ROLE_LABELS[role]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 px-1">
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.name}
            className="h-9 w-9 rounded-full shrink-0 border border-[#E5E7EB]"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#172033]">{currentUser.name}</p>
            <p className="truncate text-xs text-slate-500">
              Demo {ROLE_LABELS[currentUser.role]}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#172033] transition-colors cursor-pointer"
        >
          View Public Landing Page
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E5E7EB]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 h-16">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-display text-lg font-semibold text-[#172033] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="hidden sm:block text-xs text-slate-500 truncate">{subtitle}</p>
                )}
              </div>
            </div>
            {actions && <div className="flex items-center gap-3 shrink-0">{actions}</div>}
          </div>
        </header>

        <div className="border-b border-[#E5E7EB] bg-indigo-50/50 px-4 sm:px-8 py-2">
          <p className="mx-auto max-w-7xl text-xs text-slate-600">
            {APP_CONFIG.demoBannerText}
          </p>
        </div>

        <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
