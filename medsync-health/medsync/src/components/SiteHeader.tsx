import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ArrowRight, UserCheck, Shield } from 'lucide-react';
import { DOCTORS, SPECIALTIES } from '@/data/doctors';
import { useApp } from '@/context/AppContext';

export function SiteHeader() {
  const { role, setRole, showToast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const matchingDoctors = DOCTORS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.subspecialty.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 4);

  const matchingSpecialties = SPECIALTIES.filter((s) =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 3);

  const handleSelectRole = (targetRole: 'patient' | 'admin', targetPath: string) => {
    setRole(targetRole);
    setLoginOpen(false);
    showToast(
      targetRole === 'admin'
        ? 'Switched to Admin Demo Session (Operations & API Monitoring).'
        : 'Signed into Patient Demo Session (Jordan Taylor).'
    );
    navigate(targetPath);
  };

  const navLinkClass = (path: string) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      location.pathname === path
        ? 'text-teal-700 underline underline-offset-8 decoration-2'
        : 'text-slate-600 hover:text-[#0B1F3A]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 rounded-lg"
          >
            <img
              src="/images/logo-mark.svg"
              alt="MedSync Health mark"
              className="h-9 w-9 shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg font-bold tracking-tight text-[#0B1F3A]">
              MedSync Health
            </span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link to="/portal/doctors" className={navLinkClass('/portal/doctors')}>
              Find Doctors
            </Link>
            <a
              href="/#specialties"
              className="text-sm font-medium text-slate-600 hover:text-[#0B1F3A] whitespace-nowrap shrink-0 transition-colors"
            >
              Specialties
            </a>
            <Link to="/architecture" className={navLinkClass('/architecture')}>
              How It Works
            </Link>
          </nav>

          {/* Zone 3: Search, Login, Book Visit CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search doctors and specialties"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A] transition-colors"
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="hidden sm:inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
            >
              {role === 'admin' ? 'Admin Demo' : 'Login'}
            </button>

            <Link
              to="/portal/book"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0D9488] px-4 text-sm font-semibold text-white hover:bg-[#0B7C72] whitespace-nowrap shrink-0 transition-colors"
            >
              Book Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                to="/portal/doctors"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50"
              >
                Find Doctors
              </Link>
              <a
                href="/#specialties"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50"
              >
                Specialties
              </a>
              <Link
                to="/architecture"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B1F3A] hover:bg-slate-50"
              >
                How It Works
              </Link>
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setLoginOpen(true);
                  }}
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A]"
                >
                  Login / Demo Role Switch
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/40 px-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctors, specialties (e.g. Cardiology, Sarah Lin)..."
                className="w-full text-sm text-[#0B1F3A] outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">Doctors</p>
                <div className="mt-2 divide-y divide-slate-100">
                  {matchingDoctors.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        navigate(`/portal/doctors/${doc.id}`);
                      }}
                      className="flex w-full items-center justify-between py-2.5 text-left hover:bg-slate-50 rounded-lg px-2"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={doc.avatar}
                          alt={doc.name}
                          className="h-9 w-9 rounded-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0B1F3A]">{doc.name}</p>
                          <p className="text-xs text-slate-500">
                            {doc.specialty} · {doc.nextAvailableLabel}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>

              {matchingSpecialties.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500">Specialties</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {matchingSpecialties.map((spec) => (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/portal/doctors?specialty=${encodeURIComponent(spec.id)}`);
                        }}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:border-teal-500 hover:text-teal-700"
                      >
                        {spec.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Demo Login & Role Selector Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-xs"
          onClick={() => setLoginOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0B1F3A]">
                  Select Prototype Workspace
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Demo role switching using fictional sample accounts. No real credentials are collected.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLoginOpen(false)}
                aria-label="Close login modal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => handleSelectRole('patient', '/portal')}
                className="flex w-full items-start gap-3.5 rounded-xl border border-slate-200 p-4 text-left hover:border-teal-500 hover:bg-teal-50/40 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">
                    Patient Portal (Jordan Taylor)
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    View appointments, lab results, prescriptions, intake forms, and simulated Stripe billing.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleSelectRole('admin', '/admin')}
                className="flex w-full items-start gap-3.5 rounded-xl border border-slate-200 p-4 text-left hover:border-[#0B1F3A] hover:bg-slate-50 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B1F3A]">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">
                    Admin & API Operations Console
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Inspect scheduling connectors, OAuth 2.0 config, error logs, failed sync retries, and handover tests.
                  </p>
                </div>
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
              <span>Current session: {role}</span>
              <button
                type="button"
                onClick={() => {
                  setRole('guest');
                  setLoginOpen(false);
                  showToast('Switched to public visitor view.', 'info');
                }}
                className="font-medium text-slate-600 hover:text-[#0B1F3A]"
              >
                Sign out to Guest
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
