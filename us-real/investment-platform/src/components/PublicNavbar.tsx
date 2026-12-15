import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Properties', to: '/properties' },
    { label: 'AI Analysis', to: '/#ai-analysis' },
    { label: 'Market Insights', to: '/#market-insights' },
    { label: 'About', to: '/#about' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B731] rounded-md"
        >
          <img
            src="/images/logo-crestline.svg"
            alt="Crestline logo"
            className="h-8 w-8 shrink-0"
          />
          <span className="font-display">Crestline</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          {navLinks.map((item) => {
            const active =
              item.to === '/'
                ? location.pathname === '/' && !location.hash
                : location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-8 decoration-[#F5B731] ${
                  active ? 'text-white' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {user ? (
            <Link
              to="/app"
              className="rounded-lg bg-[#F5B731] px-4 py-2 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
            >
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-200 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-[#F5B731] px-4 py-2 text-sm font-semibold text-[#0B1120] transition-colors hover:bg-[#FAC846] whitespace-nowrap shrink-0"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 hover:bg-slate-800/60 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0B1120] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-slate-200 hover:text-[#F5B731]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-slate-800 pt-4">
              {user ? (
                <Link
                  to="/app"
                  onClick={() => setMobileOpen(false)}
                  className="w-full rounded-lg bg-[#F5B731] px-4 py-2.5 text-center text-sm font-semibold text-[#0B1120]"
                >
                  Open Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg border border-slate-700 px-4 py-2.5 text-center text-sm font-medium text-white"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-[#F5B731] px-4 py-2.5 text-center text-sm font-semibold text-[#0B1120]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
