import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config';
import { BrandMark } from './BrandMark';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-ivory/98 border-b border-rule backdrop-blur-sm'
          : 'bg-ivory border-b border-stone/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-20 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-ink transition-opacity hover:opacity-80"
          aria-label="Arokara Coffee home"
        >
          <BrandMark className="h-6 w-6 text-forest" />
          <span className="font-serif text-xl font-semibold tracking-wider text-ink lg:text-[1.35rem]">
            Arokara Coffee
          </span>
        </Link>

        {/* Zone 2: Concise single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {SITE_CONFIG.navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-forest after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-forest'
                    : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action button */}
        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            to="/contact"
            className="shrink-0 whitespace-nowrap rounded-sm bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-colors duration-150 hover:bg-forest-deep"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-rule text-ink transition-colors hover:bg-linen lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-ivory px-6 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-stone">
            {SITE_CONFIG.navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center justify-between text-base font-medium transition-colors ${
                      isActive ? 'text-forest' : 'text-ink hover:text-forest'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {pathname === item.to && (
                    <span className="text-xs font-normal text-ink-soft">
                      Current
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
            <li className="pt-4">
              <Link
                to="/contact"
                className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-forest px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-forest-deep"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
