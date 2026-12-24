import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { APP_CONFIG } from '../config';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Services', to: '/#services' },
  { label: 'Pricing', to: '/#payments' },
  { label: 'Contact', to: '/contact' },
];

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const cycleLanguage = () => {
    const order = APP_CONFIG.languages.map((item) => item.code);
    const next = order[(order.indexOf(language) + 1) % order.length];
    setLanguage(next);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3.5 pb-2 sm:px-6 lg:px-8 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-6 rounded-full border border-[#EFE3D8] bg-[#FDFBF9]/95 pl-5 pr-2.5 shadow-[0_8px_28px_-12px_rgba(31,26,23,0.12)] backdrop-blur-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4683F] rounded-full"
        >
          <img
            src="/images/logo-mark.svg"
            alt="FLOWBRIDGE logo mark"
            referrerPolicy="no-referrer"
            className="h-7 w-7 shrink-0"
          />
          <span className="text-[15px] font-bold tracking-[0.06em] text-[#1F1A17] whitespace-nowrap shrink-0">
            {APP_CONFIG.brandName}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((item) =>
            item.to.startsWith('/#') ? (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.to)}
                className="relative py-1 text-sm font-medium text-[#4D423A] hover:text-[#1F1A17] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                className={`relative py-1 text-sm transition-colors whitespace-nowrap shrink-0 ${
                  location.pathname === item.to
                    ? 'font-bold text-[#1F1A17]'
                    : 'font-medium text-[#4D423A] hover:text-[#1F1A17]'
                }`}
              >
                {item.label}
                {location.pathname === item.to && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -bottom-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#C96B40]"
                  />
                )}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <Link
            to="/login"
            className="text-sm font-semibold text-[#26201D] hover:text-[#C4683F] transition-colors whitespace-nowrap shrink-0"
          >
            Login
          </Link>
          <Link
            to="/apply"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#231914] hover:bg-[#C4683F] rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            Get Started
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={cycleLanguage}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#26201D] bg-[#FCF8F4] border border-[#E7DBD1] rounded-full whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#78695F]" aria-hidden="true" />
            {language}
          </button>
          <Link
            to="/login"
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1F1A17] rounded-full whitespace-nowrap shrink-0"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1F1A17] hover:bg-[#F6ECE4] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-[#EAE0D7] bg-white shadow-lg">
          <div className="mx-auto max-w-6xl px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) =>
              item.to.startsWith('/#') ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className="block w-full text-left px-3 py-2.5 text-sm font-medium text-[#26201D] hover:bg-[#F6ECE4] rounded-md cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-[#26201D] hover:bg-[#F6ECE4] rounded-md"
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="pt-3 mt-3 border-t border-[#E7DBD1] grid grid-cols-2 gap-2">
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-center text-sm font-medium text-[#1F1A17] bg-white border border-[#E7DBD1] rounded-md"
              >
                User Portal
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-center text-sm font-medium text-[#1F1A17] bg-white border border-[#E7DBD1] rounded-md"
              >
                Admin Console
              </Link>
            </div>
            <Link
              to="/apply"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block w-full px-4 py-2.5 text-center text-sm font-semibold text-white bg-[#C4683F] rounded-full"
            >
              Start Application
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
