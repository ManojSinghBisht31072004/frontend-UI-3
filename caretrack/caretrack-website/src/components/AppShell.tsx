import {
  ClipboardPlus,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  Users,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import { APP_CONFIG } from '../config';
import { AppSection, Resident, TimeRange } from '../types/care';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';

interface AppShellProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onReturnHome: () => void;
  residents: Resident[];
  selectedResidentId: string;
  onSelectResident: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  timeRange: TimeRange;
  onTimeRangeChange: (range: TimeRange) => void;
  draftCount: number;
  facilityName: string;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  id: AppSection;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Overview', icon: LayoutDashboard },
  { id: 'care', label: 'Care & Residents', mobileLabel: 'Residents', icon: Users },
  { id: 'workspace', label: 'Daily Workspace', mobileLabel: 'Log Update', icon: ClipboardPlus },
  { id: 'team', label: 'Team & Media', mobileLabel: 'Team', icon: Images },
  { id: 'settings', label: 'Settings', mobileLabel: 'Settings', icon: Settings },
];

export function AppShell({
  activeSection,
  onSelectSection,
  onReturnHome,
  residents,
  selectedResidentId,
  onSelectResident,
  searchQuery,
  onSearchChange,
  timeRange,
  onTimeRangeChange,
  draftCount,
  facilityName,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedResident =
    residents.find((r) => r.id === selectedResidentId) ?? residents[0];

  const handleNav = (id: AppSection) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7F6] text-[#102621]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[252px] lg:fixed lg:inset-y-0 bg-[#10322B] text-[#E6F2EC] z-30">
        <div className="px-6 pt-6 pb-7">
          <button
            type="button"
            onClick={onReturnHome}
            className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5ED0A8] rounded-lg"
            aria-label="Return to CareTrack landing page"
          >
            <BrandMark inverted className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-base font-bold tracking-wide text-white leading-tight">
                {APP_CONFIG.name.toUpperCase()}
              </p>
              <p className="text-[11px] text-[#9BBAB0] truncate mt-0.5">
                Care Coordination
              </p>
            </div>
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-1" aria-label="Primary dashboard navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#EDF4F1] text-[#10322B] font-semibold'
                    : 'text-[#B9CFC8] hover:bg-[#17443B] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'workspace' && draftCount > 0 ? (
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#1F7A63]' : 'text-[#8AB0A4]'
                    }`}
                  >
                    {draftCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-[#1D4A40]">
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[#2B6155]">
              <SafeImage
                src={APP_CONFIG.currentUser.avatar}
                alt={APP_CONFIG.currentUser.name}
                className="w-full h-full object-cover"
                fallbackLabel="SJ"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">
                {APP_CONFIG.currentUser.name}
              </p>
              <p className="text-[11px] text-[#9BBAB0] truncate">
                {APP_CONFIG.currentUser.role}
              </p>
            </div>
            <button
              type="button"
              onClick={onReturnHome}
              title="Back to landing page"
              aria-label="Back to landing page"
              className="p-1.5 rounded-lg text-[#9BBAB0] hover:text-white hover:bg-[#17443B] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#0B241F]/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-68 max-w-[82vw] h-full bg-[#10322B] text-white flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-5 flex items-center justify-between border-b border-[#1D4A40]">
              <div className="flex items-center gap-2.5">
                <BrandMark inverted className="w-7 h-7" />
                <span className="font-display text-sm font-bold tracking-wide">
                  CARETRACK
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-[#B9CFC8] hover:text-white"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                      active
                        ? 'bg-[#EDF4F1] text-[#10322B] font-semibold'
                        : 'text-[#B9CFC8]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[#1D4A40]">
              <button
                type="button"
                onClick={onReturnHome}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#2B6155] text-xs font-medium text-[#E6F2EC]"
              >
                <LogOut className="w-3.5 h-3.5" />
                Back to Website
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[252px] flex flex-col min-w-0">
        {/* Clean, single-row contextual header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E1E7E4]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg text-[#10322B] hover:bg-[#F2F5F3]"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#102621] truncate">
                  {activeSection === 'overview'
                    ? `Good morning, ${APP_CONFIG.currentUser.shortName}`
                    : NAV_ITEMS.find((n) => n.id === activeSection)?.label}
                </p>
                <p className="hidden sm:block text-xs text-[#6C7F79] truncate">
                  {facilityName} · {APP_CONFIG.dateLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Resident Switcher */}
              <div className="hidden md:flex items-center gap-2 border border-[#E1E7E4] bg-[#FAFBFB] rounded-lg px-2.5 py-1.5">
                {selectedResident.avatar ? (
                  <div className="w-5 h-5 rounded-full overflow-hidden shrink-0">
                    <SafeImage
                      src={selectedResident.avatar}
                      alt={selectedResident.name}
                      className="w-full h-full object-cover"
                      fallbackLabel={selectedResident.initials}
                    />
                  </div>
                ) : (
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-semibold ${selectedResident.accentBg}`}
                  >
                    {selectedResident.initials}
                  </span>
                )}
                <select
                  aria-label="Active resident"
                  value={selectedResidentId}
                  onChange={(e) => onSelectResident(e.target.value)}
                  className="bg-transparent text-xs font-medium text-[#102621] focus:outline-none cursor-pointer max-w-[165px]"
                >
                  {residents.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.room})
                    </option>
                  ))}
                </select>
              </div>

              {/* Search */}
              <div className="hidden xl:flex items-center gap-2 border border-[#E1E7E4] bg-[#FAFBFB] rounded-lg px-3 py-1.5 w-48 focus-within:border-[#1F7A63]">
                <Search className="w-3.5 h-3.5 text-[#6C7F79] shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search records..."
                  className="w-full bg-transparent text-xs text-[#102621] placeholder:text-[#8A9994] focus:outline-none"
                />
              </div>

              {/* Single global time range control */}
              <div
                className="inline-flex items-center p-0.5 bg-[#F2F5F3] rounded-lg"
                role="group"
                aria-label="Time range"
              >
                {(
                  [
                    { id: 'today', label: 'Today' },
                    { id: '7d', label: '7D' },
                    { id: '30d', label: '30D' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTimeRangeChange(item.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                      timeRange === item.id
                        ? 'bg-white text-[#10322B] shadow-xs'
                        : 'text-[#6C7F79] hover:text-[#102621]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>

        {/* Mobile Bottom Thumb Nav (strictly compact <10% viewport height) */}
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E1E7E4] h-16 px-2 flex items-center justify-around"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex flex-col items-center justify-center gap-1 px-2 py-1 min-w-[56px] rounded-lg transition-colors ${
                  active ? 'text-[#1F7A63]' : 'text-[#6C7F79]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium whitespace-nowrap">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
