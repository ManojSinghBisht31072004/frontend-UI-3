import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLanguage } from '@/hooks/useLanguage';
import type { NavKey } from '@/types/language';

const NAV_ITEMS: Array<{ key: NavKey; path: string }> = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'projects', path: '/projects' },
  { key: 'contact', path: '/contact' },
];

export function Navbar() {
  const { t, localizedPath } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizedPath = location.pathname.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const isActive = (itemPath: string) => {
    if (itemPath === '/') {
      return normalizedPath === '/';
    }
    return normalizedPath === itemPath || normalizedPath.startsWith(`${itemPath}/`);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 pb-2 sm:px-6 sm:pt-4 lg:px-8">
      {/* Floating rounded-full pill navigation bar */}
      <div className="mx-auto flex h-[56px] max-w-[1220px] items-center justify-between gap-2 rounded-full border border-[#E2E8F0]/90 bg-white/95 ps-3.5 pe-2 shadow-[0_10px_30px_rgba(11,31,58,0.08)] backdrop-blur-md transition-all duration-150 sm:h-[62px] sm:gap-6 sm:ps-5 sm:pe-2.5">
        {/* Zone 1: Brand Wordmark (hides text on narrow mobile <430px or when mobile menu opens) */}
        <Link
          to={localizedPath('/')}
          aria-label="NOVA DIGITAL"
          className="inline-flex min-w-0 shrink-0 items-center whitespace-nowrap focus-visible:rounded-full"
        >
          <BrandLogo
            variant="dark"
            textClassName={mobileOpen ? 'hidden lg:inline' : 'hidden min-[430px]:inline'}
          />
        </Link>

        {/* Zone 2: Centered Desktop Navigation Links */}
        <nav
          aria-label={t.navAria.main}
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.key}
                to={localizedPath(item.path)}
                data-active={active}
                className={`nav-link-underline whitespace-nowrap shrink-0 text-[15px] font-medium transition-colors duration-150 ${
                  active ? 'text-[#0B1F3A] font-semibold' : 'text-[#495568] hover:text-[#0B1F3A]'
                }`}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.navAria.closeMenu : t.navAria.toggleMenu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE5F2] bg-[#F8FAFC] text-[#0B1F3A] transition-colors hover:border-[#CBD5E1] hover:bg-white sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label={t.navAria.main}
          className="mx-auto mt-2 max-w-[1220px] rounded-2xl border border-[#E2E8F0] bg-white/98 p-3 shadow-[0_14px_34px_rgba(11,31,58,0.12)] backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.key}
                  to={localizedPath(item.path)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 text-[15px] font-medium transition-colors ${
                    active
                      ? 'bg-[#EBF3FF] text-[#0F6FFF]'
                      : 'text-[#0B1F3A] hover:bg-[#F4F7FC]'
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
