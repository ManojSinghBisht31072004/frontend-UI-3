import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  LayoutDashboard,
  Menu,
  Settings,
  Stethoscope,
  X,
} from 'lucide-react';
import { PawcareLogo } from '@/components/PawcareLogo';

export type AdminSectionId =
  | 'overview'
  | 'appointments'
  | 'care-team'
  | 'content'
  | 'settings';

export interface AdminNavSection {
  id: AdminSectionId;
  label: string;
  tabs: { id: string; label: string }[];
}

export const ADMIN_SECTIONS: AdminNavSection[] = [
  {
    id: 'overview',
    label: 'Overview',
    tabs: [
      { id: 'summary', label: 'Summary' },
      { id: 'activity', label: 'Recent Activity' },
    ],
  },
  {
    id: 'appointments',
    label: 'Appointments',
    tabs: [
      { id: 'all', label: 'All Requests' },
      { id: 'pending', label: 'Pending Review' },
      { id: 'confirmed', label: 'Confirmed & Done' },
      { id: 'owners', label: 'Pet Owners' },
    ],
  },
  {
    id: 'care-team',
    label: 'Care & Team',
    tabs: [
      { id: 'services', label: 'Services' },
      { id: 'vets', label: 'Veterinary Team' },
    ],
  },
  {
    id: 'content',
    label: 'Website Content',
    tabs: [
      { id: 'homepage', label: 'Homepage Copy' },
      { id: 'contact', label: 'Clinic Contact' },
      { id: 'messages', label: 'Contact Messages' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    tabs: [
      { id: 'demo', label: 'Demo Data' },
      { id: 'preferences', label: 'Preferences' },
    ],
  },
];

const SECTION_ICONS: Record<AdminSectionId, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  appointments: CalendarDays,
  'care-team': Stethoscope,
  content: FileText,
  settings: Settings,
};

interface AdminLayoutProps {
  activeSection: AdminSectionId;
  activeTab: string;
  onSelectSection: (section: AdminSectionId) => void;
  onSelectTab: (tabId: string) => void;
  headerAction?: ReactNode;
  children: ReactNode;
}

export function AdminLayout({
  activeSection,
  activeTab,
  onSelectSection,
  onSelectTab,
  headerAction,
  children,
}: AdminLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const currentSection =
    ADMIN_SECTIONS.find((s) => s.id === activeSection) ?? ADMIN_SECTIONS[0];

  const renderSidebarNav = () => (
    <nav className="flex flex-col gap-1 px-3 py-4" aria-label="Admin navigation">
      {ADMIN_SECTIONS.map((section) => {
        const Icon = SECTION_ICONS[section.id];
        const isActive = section.id === activeSection;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => {
              onSelectSection(section.id);
              setDrawerOpen(false);
            }}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap ${
              isActive
                ? 'bg-forest text-ivory font-semibold'
                : 'text-charcoal/80 hover:bg-sage-soft/70 hover:text-forest'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{section.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-ivory text-charcoal">
      {/* Desktop Sidebar (5 streamlined parent items) */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <div className="flex h-16 items-center border-b border-line px-5">
          <Link to="/" aria-label="Back to Pawcare site">
            <PawcareLogo compact />
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto">{renderSidebarNav()}</div>

        <div className="border-t border-line p-4">
          <p className="text-xs leading-relaxed text-muted">
            Frontend demo stored locally in your browser.
          </p>
          <Link
            to="/"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-ivory px-3 py-2 text-xs font-semibold text-forest transition-colors hover:bg-sage-soft/60"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-forest/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative flex w-64 flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <PawcareLogo compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-1.5 text-forest hover:bg-sage-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderSidebarNav()}</div>
            <div className="border-t border-line p-4">
              <Link
                to="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-ivory px-3 py-2 text-xs font-semibold text-forest"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Website
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Admin Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-white/95 px-5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-forest hover:bg-sage-soft lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-muted whitespace-nowrap">Clinic Admin</span>
              <span className="text-line">/</span>
              <span className="font-display font-semibold text-forest truncate">
                {currentSection.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {headerAction}
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center rounded-xl bg-forest px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-forest-hover whitespace-nowrap shrink-0"
            >
              New Request
            </Link>
          </div>
        </header>

        {/* Horizontal Side-by-Side Sub-Feature Tabs */}
        <div className="border-b border-line bg-white px-5 sm:px-8">
          <div className="flex items-center gap-6 overflow-x-auto" role="tablist">
            {currentSection.tabs.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTab(tab.id)}
                  className={`relative whitespace-nowrap shrink-0 py-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-forest font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-forest'
                      : 'text-muted hover:text-forest'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Viewport Body */}
        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
