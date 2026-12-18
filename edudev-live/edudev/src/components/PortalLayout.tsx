import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, Search, X, type LucideIcon } from 'lucide-react';
import { UserRole } from '@/types/lms';
import { APP_CONFIG } from '@/config';

export interface PortalTab {
  id: string;
  label: string;
}

export interface PortalSection {
  id: string;
  label: string;
  icon: LucideIcon;
  tabs: PortalTab[];
}

interface PortalLayoutProps {
  role: UserRole;
  portalTitle: string;
  userName: string;
  userSubtitle: string;
  userAvatar: string;
  sections: PortalSection[];
  activeSectionId: string;
  activeTabId: string;
  onSelectSection: (sectionId: string, defaultTabId: string) => void;
  onSelectTab: (tabId: string) => void;
  onOpenSearch: () => void;
  children: ReactNode;
}

export function PortalLayout({
  role,
  portalTitle,
  userName,
  userSubtitle,
  userAvatar,
  sections,
  activeSectionId,
  activeTabId,
  onSelectSection,
  onSelectTab,
  onOpenSearch,
  children,
}: PortalLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const currentSection = sections.find((s) => s.id === activeSectionId) ?? sections[0];

  const roleAccent = {
    student: 'from-indigo-500 to-violet-500',
    parent: 'from-emerald-500 to-teal-500',
    tutor: 'from-orange-500 to-rose-500',
  }[role];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-2">
          <Link to="/" className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <img
              src="/images/edudev-logo.svg"
              alt="EduDev Live"
              className="h-8 w-8 rounded-lg"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-sm font-extrabold text-slate-900">{APP_CONFIG.brandName}</p>
              <p className="text-[11px] font-medium text-slate-500">{portalTitle}</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 4 Streamlined Sidebar Sections */}
        <nav className="space-y-1.5" aria-label="Portal sections">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = section.id === currentSection.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => {
                  onSelectSection(section.id, section.tabs[0].id);
                  setMobileSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? `bg-gradient-to-r ${roleAccent} text-white shadow-sm`
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{section.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile + Home link */}
      <div className="space-y-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
          <img
            src={userAvatar}
            alt={userName}
            className="h-9 w-9 rounded-full object-cover border border-white shadow-xs"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-900">{userName}</p>
            <p className="truncate text-[11px] text-slate-500">{userSubtitle}</p>
          </div>
        </div>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Homepage
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50/70">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200/80 bg-white/95">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/35 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-64 bg-white shadow-2xl">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Portal Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open portal navigation"
                className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
              <div className="flex items-center gap-2 text-sm min-w-0">
                <span className="font-semibold text-slate-400 hidden sm:inline">{portalTitle}</span>
                <span className="text-slate-300 hidden sm:inline">/</span>
                <h1 className="truncate font-bold text-slate-900">{currentSection.label}</h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Role Switcher */}
              <div className="hidden sm:flex items-center rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                {(['student', 'parent', 'tutor'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => navigate(`/${r}`)}
                    className={`rounded-lg px-2.5 py-1 capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      role === r
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {r === 'tutor' ? 'Tutor / Admin' : r}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Quick search"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Side-by-Side Horizontal Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 bg-slate-50/70 px-4 py-2 sm:px-8">
            {currentSection.tabs.map((tab) => {
              const tabActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tabActive
                      ? 'bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
