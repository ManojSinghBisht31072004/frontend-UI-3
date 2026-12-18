import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowLeftRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export interface SidebarSection {
  id: string;
  label: string;
  icon: LucideIcon;
  to: string;
  matchPrefixes: string[];
  tabs?: { label: string; to: string }[];
}

interface WorkspaceShellProps {
  workspaceTitle: string;
  workspaceSubtitle: string;
  switchAction: { label: string; to: string };
  sections: SidebarSection[];
  children: ReactNode;
}

export function WorkspaceShell({
  workspaceTitle,
  workspaceSubtitle,
  switchAction,
  sections,
  children,
}: WorkspaceShellProps) {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeSection =
    sections.find((sec) =>
      sec.matchPrefixes.some((prefix) =>
        prefix === sec.to && (prefix === '/portal' || prefix === '/admin')
          ? location.pathname === prefix
          : location.pathname.startsWith(prefix)
      )
    ) ?? sections[0];

  const isTabActive = (tabPath: string) => {
    if (tabPath === '/portal/doctors' && location.pathname.startsWith('/portal/doctors')) {
      return true;
    }
    if (tabPath === '/portal/book' && location.pathname.startsWith('/portal/confirmation')) {
      return true;
    }
    return location.pathname === tabPath;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F9FD]">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row">
        {/* Mobile Workspace Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div>
            <p className="text-sm font-bold text-[#0B1F3A]">{workspaceTitle}</p>
            <p className="text-xs text-slate-500">{activeSection.label}</p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A]"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            Menu
          </button>
        </div>

        {/* Streamlined Sidebar (Max 4–5 items) */}
        <aside
          className={`${
            drawerOpen ? 'block' : 'hidden'
          } w-full shrink-0 border-b border-slate-200 bg-white px-4 py-6 lg:block lg:w-64 lg:border-b-0 lg:border-r`}
        >
          <div className="px-2">
            <h1 className="font-serif text-lg font-bold text-[#0B1F3A]">{workspaceTitle}</h1>
            <p className="mt-0.5 text-xs text-slate-500">{workspaceSubtitle}</p>
          </div>

          <nav aria-label="Workspace sections" className="mt-6 space-y-1.5">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection.id === section.id;
              return (
                <Link
                  key={section.id}
                  to={section.to}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EDF9F7] text-[#0B6B61] font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isActive ? 'text-[#0D9488]' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{section.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-slate-100 pt-5 px-1">
            <Link
              to={switchAction.to}
              onClick={() => setDrawerOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] hover:border-teal-500 hover:bg-white transition-colors"
            >
              <span>{switchAction.label}</span>
              <ArrowLeftRight className="h-3.5 w-3.5 text-teal-600" />
            </Link>
          </div>
        </aside>

        {/* Main Viewport with Horizontal Tabs */}
        <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 lg:py-8">
          {activeSection.tabs && activeSection.tabs.length > 0 && (
            <div className="mb-6 border-b border-slate-200">
              <div className="-mb-px flex items-center gap-2 overflow-x-auto pb-0.5">
                {activeSection.tabs.map((tab) => {
                  const active = isTabActive(tab.to);
                  return (
                    <Link
                      key={tab.to}
                      to={tab.to}
                      className={`whitespace-nowrap shrink-0 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#0D9488] text-[#0B1F3A] font-semibold'
                          : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-[#0B1F3A]'
                      }`}
                    >
                      {tab.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {children}
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}
