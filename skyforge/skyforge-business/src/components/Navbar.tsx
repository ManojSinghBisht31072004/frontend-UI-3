import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { NAV_LINKS } from '@/src/data/siteData';
import { SKYFORGE_EASE } from '@/src/components/MotionPrimitives';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 pb-2 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-6 rounded-full border bg-white/92 pl-5 pr-2.5 backdrop-blur-md transition-all duration-200 sm:gap-8 sm:pl-6 ${
          scrolled
            ? 'border-slate-200/90 shadow-[0_12px_32px_-12px_rgba(8,20,46,0.16)]'
            : 'border-white/90 shadow-[0_8px_28px_-12px_rgba(8,20,46,0.10)]'
        }`}
      >
        {/* Zone 1: Single-line brand mark */}
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] focus-visible:ring-offset-2"
          aria-label="SKYFORGE Home"
        >
          <BrandLogo tone="dark" />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] rounded ${
                  isActive
                    ? 'font-semibold text-[#08142E]'
                    : 'text-[#4B586E] hover:text-[#08142E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: SKYFORGE_EASE }}
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#1D6FF2]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary pill action */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/contact"
            className="group hidden sm:inline-flex items-center justify-center gap-1.5 rounded-full bg-[#08142E] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D6FF2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#08142E] transition-colors hover:border-[#1D6FF2]/40 hover:bg-[#EEF4FF] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6FF2]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile floating card drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: SKYFORGE_EASE }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white/98 shadow-xl backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF4FF] text-[#1D6FF2]'
                        : 'text-[#334155] hover:bg-slate-50 hover:text-[#08142E]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#08142E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D6FF2]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
