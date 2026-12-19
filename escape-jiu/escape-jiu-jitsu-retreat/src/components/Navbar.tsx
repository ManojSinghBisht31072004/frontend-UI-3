import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/src/config/siteConfig';

const DESKTOP_LINKS = [
  { label: 'Retreats', to: '/bali-retreat' },
  { label: 'Experience', to: '/experience' },
  { label: 'Packages', to: '/packages' },
  { label: 'Itinerary', to: '/itinerary' },
  { label: 'FAQ', to: '/faq' },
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

  const isHome = pathname === '/';
  const isOverHero = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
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
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isOverHero
            ? 'border-b border-white/12 bg-gradient-to-b from-[#1A1914]/70 via-[#1A1914]/30 to-transparent text-[#F8F5EE]'
            : 'border-b border-[#E5DEC9] bg-[#F8F5EE]/95 text-[#1A1916] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-8 px-6 md:px-10 lg:px-12">
          {/* Zone 1: Minimalist serif wordmark */}
          <Link
            to="/"
            aria-label={siteConfig.brandName}
            className="shrink-0 whitespace-nowrap font-display text-[25px] leading-none font-medium tracking-[0.24em] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
          >
            {siteConfig.wordmark}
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
                  className={`relative shrink-0 whitespace-nowrap text-[13px] font-medium tracking-[0.03em] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1.5 h-[1.5px] bg-current transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Champagne-bronze CTA / Mobile menu toggle */}
          <div className="flex shrink-0 items-center">
            <Link
              to="/booking"
              className={`hidden shrink-0 items-center justify-center rounded-md px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-colors duration-200 lg:inline-flex ${
                isOverHero
                  ? 'bg-[#B39C74] text-[#1A1916] hover:bg-[#C6B18C]'
                  : 'bg-[#2C2A22] text-[#F8F5EE] hover:bg-[#8C7550]'
              }`}
            >
              Book Retreat
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current lg:hidden"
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
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#2C2A22] px-6 pt-28 pb-10 text-[#F8F5EE] transition-all duration-300 ease-out lg:hidden ${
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
                className={`border-b border-white/12 py-4 font-display text-[26px] leading-tight transition-colors ${
                  active ? 'text-[#C6B18C]' : 'text-[#F8F5EE] hover:text-[#C6B18C]'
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
            className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#B39C74] px-6 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1A1916] transition-colors hover:bg-[#C6B18C]"
          >
            Book Your Retreat
          </Link>
          <p className="text-center text-[12px] text-[#C9C1B2]">
            {siteConfig.inauguralRetreat.venue} · {siteConfig.inauguralRetreat.shortLocation} ·{' '}
            {siteConfig.inauguralRetreat.dateLabel}
          </p>
        </div>
      </div>
    </>
  );
}
