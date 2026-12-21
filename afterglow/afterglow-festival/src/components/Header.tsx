import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { useMyNight } from '@/src/hooks/useMyNight';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedIds } = useMyNight();
  const { pathname, search } = useLocation();
  const savedCount = savedIds.length;
  const isStagesActive = pathname === '/info' && search.includes('tab=stages');
  const isInfoActive = pathname === '/info' && !isStagesActive;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 py-1 ${
      isActive
        ? 'text-[#C8FF00] border-[#C8FF00]'
        : 'text-[#C7CCD6] border-transparent hover:text-[#F4F5F7]'
    }`;

  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#0B0C0E]/92 backdrop-blur-md border-b border-white/8">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark */}
        <Link to="/" onClick={() => setMenuOpen(false)} className="whitespace-nowrap shrink-0">
          <BrandLogo />
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          <NavLink to="/lineup" className={navLinkClass}>
            Lineup
          </NavLink>
          <NavLink to="/my-night" className={navLinkClass}>
            {savedCount > 0 ? `My Night (${savedCount})` : 'My Night'}
          </NavLink>
          <NavLink to="/tickets" className={navLinkClass}>
            Tickets
          </NavLink>
          <Link to="/info?tab=stages" className={navLinkClass({ isActive: isStagesActive })}>
            Stages
          </Link>
          <Link to="/info" className={navLinkClass({ isActive: isInfoActive })}>
            Info
          </Link>
        </nav>

        {/* Zone 3: 1 primary CTA on desktop, compact drawer toggle on mobile */}
        <div className="flex items-center shrink-0">
          <Link
            to="/tickets"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#C8FF00] px-5 py-2 text-sm font-bold text-[#0B0C0E] hover:bg-[#D6FF3D] transition-colors whitespace-nowrap shrink-0"
          >
            Get Tickets
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#F4F5F7] hover:bg-white/8 transition-colors"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu drawer */}
      {menuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#111317] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile menu">
            {[
              { to: '/', label: 'Home' },
              { to: '/lineup', label: 'Lineup & Timetable' },
              { to: '/my-night', label: savedCount > 0 ? `My Night (${savedCount})` : 'My Night' },
              { to: '/tickets', label: 'Tickets' },
              { to: '/info?tab=stages', label: 'Festival Stages' },
              { to: '/info?tab=venue', label: 'Venue & Travel' },
              { to: '/info?tab=faqs', label: 'FAQs & Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between border-b border-white/6 px-2 text-base font-medium text-[#F4F5F7] hover:text-[#C8FF00] transition-colors last:border-b-0"
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
