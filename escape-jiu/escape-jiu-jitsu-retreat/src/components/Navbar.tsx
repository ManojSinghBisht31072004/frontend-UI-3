import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';

const DESKTOP_LINKS = [
  { label: 'Our Retreats', to: '/bali-retreat' },
  { label: 'The Experience', to: '/experience' },
  { label: 'Bali 2027', to: '/itinerary' },
  { label: 'Accommodation', to: '/packages' },
  { label: 'Waitlist', to: '/waitlist' },
];

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Bali Retreat — Nov 2027', to: '/bali-retreat' },
  { label: 'The Experience', to: '/experience' },
  { label: 'Accommodation & Packages', to: '/packages' },
  { label: 'Sample Itinerary', to: '/itinerary' },
  { label: 'Hosts & Instructors', to: '/hosts' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Join the Waitlist', to: '/waitlist' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-[#E5DEC9]/80 bg-[#F9F7F2]/95 text-[#1D1C19] backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_4px_24px_-16px_rgba(29,28,25,0.22)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-8 px-6 md:px-10 lg:px-12">
          {/* Zone 1: Minimalist serif wordmark */}
          <Link
            to="/"
            aria-label={siteConfig.brandName}
            className="flex shrink-0 flex-col items-center leading-none whitespace-nowrap transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19]"
          >
            <span className="font-display text-[26px] font-medium tracking-[0.22em] text-[#1D1C19]">
              {siteConfig.wordmark}
            </span>
          </Link>

          {/* Zone 2: Five concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {DESKTOP_LINKS.map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative shrink-0 whitespace-nowrap text-[13px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    active ? 'text-[#1D1C19]' : 'text-[#555047] hover:text-[#1D1C19]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1.5 h-[1.5px] bg-[#1D1C19] transition-transform duration-250 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Outlined Book Retreat button / Mobile toggle */}
          <div className="flex shrink-0 items-center">
            <Link
              to="/booking"
              className="hidden shrink-0 items-center justify-center rounded-md border border-[#1D1C19]/35 bg-transparent px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] whitespace-nowrap transition-colors duration-200 hover:border-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#F9F7F2] lg:inline-flex"
            >
              Book Retreat
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center text-[#1D1C19] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Editorial Mobile Menu */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#F9F7F2] px-6 pt-28 pb-10 text-[#1D1C19] transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col overflow-y-auto">
          {MOBILE_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`border-b border-[#E2DBD0] py-4 font-display text-[26px] leading-tight transition-colors ${
                  active ? 'text-[#4E5A47]' : 'text-[#1D1C19] hover:text-[#4E5A47]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 space-y-4">
          <Link
            to="/booking"
            className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#1D1C19] px-6 py-3.5 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F9F7F2] transition-colors hover:bg-[#4E5A47]"
          >
            Book Your Retreat
          </Link>
          <p className="text-center text-[12px] text-[#5B564D]">
            {siteConfig.inauguralRetreat.venue} · {siteConfig.inauguralRetreat.shortLocation} ·{' '}
            {siteConfig.inauguralRetreat.dateLabel}
          </p>
        </div>
      </div>
    </>
  );
}
