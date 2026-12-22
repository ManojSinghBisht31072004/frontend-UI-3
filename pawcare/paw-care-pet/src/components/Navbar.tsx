import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '@/config';
import { PawcareLogo } from '@/components/PawcareLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 rounded-full border border-line/85 bg-white/95 px-4 shadow-[0_12px_32px_rgba(37,59,50,0.08)] backdrop-blur-md sm:px-6">
        {/* Zone 1: Brand mark */}
        <Link to="/" className="whitespace-nowrap shrink-0 pl-1" aria-label="PAWCARE Home">
          <PawcareLogo compact />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-charcoal/80"
        >
          {BRAND_CONFIG.navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-forest ${
                  isActive
                    ? 'text-forest font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-forest'
                    : ''
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-ivory shadow-[0_4px_14px_rgba(37,59,50,0.18)] transition-all hover:bg-forest-hover hover:shadow-[0_6px_18px_rgba(37,59,50,0.24)] whitespace-nowrap shrink-0"
          >
            Book an Appointment
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-ivory/70 text-forest transition-colors hover:bg-sage-soft md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile floating navigation drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2.5 max-w-6xl rounded-3xl border border-line bg-white/98 p-4 shadow-[0_18px_40px_rgba(37,59,50,0.12)] backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {BRAND_CONFIG.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-sage-soft text-forest font-semibold'
                      : 'text-charcoal hover:bg-sage-soft/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="my-2 border-t border-line" />
            <Link
              to="/book"
              className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
            >
              Book an Appointment
            </Link>
            <Link
              to="/admin"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-line bg-ivory px-5 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-sage-soft/60"
            >
              Open Admin Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
