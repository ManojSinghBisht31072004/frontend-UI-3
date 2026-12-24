import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';

/**
 * Floating rounded white pill header matching user reference (Screenshot_2026-12-22_170312_4373b00d.png):
 * Centered rounded-full white surface floating off top edge, logo left, clean links center, rounded pill CTA right.
 */
export const FloatingPillHeader: React.FC = () => {
  const location = useLocation();
  const [mobileMenu, setMobileMenu] = useState(false);

  const navItems = [
    { label: 'Overview', to: '/overview' },
    { label: 'Inventory', to: '/inventory' },
    { label: 'Warehouses', to: '/inventory?tab=warehouses' },
    { label: 'Analytics', to: '/sales-demand?tab=cockpit' },
    { label: 'Integrations', to: '/system?tab=integrations' },
  ];

  const isActive = (to: string) => {
    const base = to.split('?')[0];
    if (to.includes('tab=warehouses')) {
      return location.pathname === '/inventory' && location.search.includes('warehouses');
    }
    if (to === '/inventory') {
      return location.pathname === '/inventory' && !location.search.includes('warehouses');
    }
    return location.pathname === base;
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3.5 pb-2 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[64px] max-w-[1160px] items-center justify-between gap-6 rounded-full border border-[#E5EAE3]/80 bg-white/95 px-5 shadow-[0_8px_30px_rgba(18,60,50,0.08)] backdrop-blur-md sm:px-7">
        {/* Left: POLYTRACK Logo */}
        <Link to="/" className="flex shrink-0 items-center whitespace-nowrap">
          <img
            src="/assets/aistudio/01-polytrack-logo_392e7b6f.png"
            alt="POLYTRACK"
            className="h-8 w-auto object-contain sm:h-[34px]"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Center: Clean single-line links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] transition-colors ${
                  active
                    ? 'font-bold text-[#123C32]'
                    : 'font-medium text-[#526058] hover:text-[#123C32]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#15966B]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Single crisp rounded pill CTA + mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/inventory"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#123C32] to-[#15966B] px-5 py-2.5 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(21,150,107,0.28)] transition-all hover:from-[#0F3129] hover:to-[#127D59] sm:inline-flex"
          >
            Explore Inventory
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#123C32] hover:bg-[#F2F6F0] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileMenu && (
        <div className="mx-auto mt-2 max-w-[1160px] rounded-2xl border border-[#E5EAE3] bg-white p-3 shadow-floating md:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileMenu(false)}
              className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#123C32] hover:bg-[#F2F7F3]"
            >
              Home
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenu(false)}
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#123C32] hover:bg-[#F2F7F3]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/inventory"
              onClick={() => setMobileMenu(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#123C32] px-4 py-2.5 text-sm font-bold text-white"
            >
              Explore Inventory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
