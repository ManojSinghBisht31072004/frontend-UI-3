import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { APP_CONFIG } from '@/config';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export function Header() {
  const location = useLocation();
  const scrolled = useScrollPosition(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHeroRoute =
    location.pathname === '/' || location.pathname.startsWith('/work/');
  const useSolidSurface = scrolled || !isHeroRoute || menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-cinema ${
          useSolidSurface
            ? 'bg-obsidian/95 text-ivory border-b border-ivory/10'
            : 'bg-transparent text-ivory'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-editorial items-center justify-between gap-8 px-6 md:px-12 lg:px-16">
          {/* Zone 1: Single-line typographic wordmark */}
          <Link
            to="/"
            className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase whitespace-nowrap shrink-0 text-ivory hover:text-bronze transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
          >
            {APP_CONFIG.brandName}
          </Link>

          {/* Zone 2: Minimal navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-[0.2em] uppercase"
          >
            {APP_CONFIG.navItems.map((item) => {
              const active = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze ${
                    active ? 'text-ivory' : 'text-ivory/75 hover:text-ivory'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-bronze transition-opacity duration-200 ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary text action */}
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="hidden lg:inline-block whitespace-nowrap shrink-0 border-b border-bronze/70 pb-0.5 text-[11px] font-medium tracking-[0.2em] uppercase text-ivory hover:text-bronze hover:border-bronze transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
            >
              Let&apos;s Collaborate
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center md:hidden text-ivory hover:text-bronze transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-bronze"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Minimal mobile menu overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-obsidian px-6 pb-10 pt-24 text-ivory md:hidden"
        >
          <nav className="flex flex-col gap-6 border-t border-ivory/15 pt-10">
            {APP_CONFIG.navItems.map((item) => {
              const active = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-serif text-4xl font-normal tracking-tight transition-colors ${
                    active ? 'text-bronze' : 'text-ivory hover:text-bronze'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/cms-structure"
              className="pt-4 font-sans text-xs tracking-[0.2em] uppercase text-muted hover:text-ivory transition-colors"
            >
              Content Structure (WP-Ready)
            </Link>
          </nav>

          <div className="border-t border-ivory/15 pt-6 flex flex-col gap-3">
            <p className="text-xs tracking-[0.16em] uppercase text-muted">
              {APP_CONFIG.supportingLine}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-bronze"
            >
              Let&apos;s Collaborate <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
