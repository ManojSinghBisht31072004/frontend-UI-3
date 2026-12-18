import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, X, ArrowRight, GraduationCap, Users, ShieldCheck, Home } from 'lucide-react';
import { APP_CONFIG } from '@/config';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenJoin: () => void;
}

export function Header({ onOpenSearch, onOpenJoin }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorNav = (hash: string) => {
    setDrawerOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg"
          >
            <img
              src="/images/edudev-logo.svg"
              alt="EduDev Live logo"
              className="h-8 w-8 rounded-lg object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {APP_CONFIG.brandName}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => handleAnchorNav('live-preview')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Live Preview
            </button>
            <button
              type="button"
              onClick={() => handleAnchorNav('curriculum')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Courses
            </button>
            <button
              type="button"
              onClick={() => handleAnchorNav('pricing')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pricing
            </button>
            <Link
              to="/student"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Portals
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search courses and lessons"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onOpenJoin}
              className="inline-flex h-9 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 px-4 text-xs sm:text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Join Free
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/35 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between bg-white p-6 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/edudev-logo.svg"
                    alt="EduDev Live"
                    className="h-7 w-7"
                    referrerPolicy="no-referrer"
                  />
                  <span className="font-bold text-slate-900">EduDev Live</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation drawer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1">
                <p className="px-3 pb-1 text-xs font-semibold text-slate-400">Navigation</p>
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Home className="h-4 w-4 text-indigo-500" />
                  Homepage
                </Link>
                <button
                  type="button"
                  onClick={() => handleAnchorNav('curriculum')}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <GraduationCap className="h-4 w-4 text-sky-500" />
                  Curriculum & Tracks
                </button>
                <button
                  type="button"
                  onClick={() => handleAnchorNav('pricing')}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4 text-orange-500" />
                  Plans & Monthly Pass
                </button>
              </div>

              <div className="space-y-1 border-t border-slate-100 pt-4">
                <p className="px-3 pb-1 text-xs font-semibold text-slate-400">LMS Portals</p>
                <Link
                  to="/student"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <GraduationCap className="h-4 w-4 text-indigo-600" />
                  Student Portal
                </Link>
                <Link
                  to="/parent"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <Users className="h-4 w-4 text-emerald-600" />
                  Parent Tracker
                </Link>
                <Link
                  to="/tutor"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-purple-50 hover:text-purple-700"
                >
                  <ShieldCheck className="h-4 w-4 text-purple-600" />
                  Tutor / Admin Portal
                </Link>
              </div>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenJoin();
                }}
                className="w-full rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 px-4 py-3 text-sm font-semibold text-white shadow-sm cursor-pointer"
              >
                Start Free Trial Pass
              </button>
              <p className="text-xs leading-relaxed text-slate-400">
                Simulated LMS prototype with persistent local state.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
