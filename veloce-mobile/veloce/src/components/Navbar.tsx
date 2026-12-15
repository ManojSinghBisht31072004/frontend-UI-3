import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronDown, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { SERVICES_DATA } from '@/data/services';

export function BrandLogo() {
  return (
    <span className="inline-flex shrink-0 flex-col leading-none">
      <svg
        width="82"
        height="13"
        viewBox="0 0 82 13"
        fill="none"
        aria-hidden="true"
        className="mb-0.5"
      >
        <path
          d="M2 11.5C15 3.4 37 0.7 61 3.1C69.5 3.9 75.5 6.1 80 8.5C70.5 6.4 59.5 5.4 48 5.6C30 5.9 15.5 8.4 6.5 12L2 11.5Z"
          fill="#0B1528"
        />
        <path
          d="M38 2.3C49.5 1.8 63.5 3.4 77.5 8.2C69 6.2 57 4.8 44 4.6L38 2.3Z"
          fill="#0B68F5"
        />
      </svg>
      <span className="font-display text-[22px] font-extrabold tracking-tight text-[#0B1528]">
        Veloce<span className="text-[#0B68F5]">Detail</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [servicesOpen]);

  const isHome = location.pathname === '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-slate-200/80 bg-white/95 shadow-[0_8px_28px_-16px_rgba(11,21,40,0.16)] backdrop-blur-md'
          : isHome
            ? 'bg-transparent'
            : 'border-b border-slate-200/60 bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:h-[70px] lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label={SITE_CONFIG.name}
          className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Clean Single-Line Navigation matching first-screen screenshot */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <Link
            to="/"
            className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
              location.pathname === '/'
                ? 'text-[#0B68F5]'
                : 'text-[#0B1528] hover:text-[#0B68F5]'
            }`}
          >
            Home
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#0B68F5] transition-opacity ${
                location.pathname === '/' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Link>

          {/* Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
                location.pathname === '/services' || servicesOpen
                  ? 'text-[#0B68F5]'
                  : 'text-[#0B1528] hover:text-[#0B68F5]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#0B68F5] transition-opacity ${
                  location.pathname === '/services' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 mt-3 w-64 -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_20px_48px_-14px_rgba(11,21,40,0.2)]">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.id}
                    to={`/book?package=${service.recommendedPackageId}&service=${encodeURIComponent(
                      service.title,
                    )}`}
                    className="flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F2F7FF]"
                  >
                    <span className="font-display text-xs font-bold text-[#0B1528]">
                      {service.title}
                    </span>
                    <span className="text-[11px] text-[#52627A]">{service.subtitle}</span>
                  </Link>
                ))}
                <div className="mt-1 border-t border-slate-100 pt-1">
                  <Link
                    to="/services"
                    className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-bold text-[#0B68F5] hover:bg-[#EBF3FF]"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
              location.pathname === '/pricing'
                ? 'text-[#0B68F5]'
                : 'text-[#0B1528] hover:text-[#0B68F5]'
            }`}
          >
            Pricing
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#0B68F5] transition-opacity ${
                location.pathname === '/pricing' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Link>

          <Link
            to="/about"
            className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
              location.pathname === '/about'
                ? 'text-[#0B68F5]'
                : 'text-[#0B1528] hover:text-[#0B68F5]'
            }`}
          >
            About
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#0B68F5] transition-opacity ${
                location.pathname === '/about' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Link>

          <Link
            to="/#gallery"
            className="shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold text-[#0B1528] transition-colors hover:text-[#0B68F5]"
          >
            Gallery
          </Link>

          <Link
            to="/#faq"
            className="shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold text-[#0B1528] transition-colors hover:text-[#0B68F5]"
          >
            FAQ
          </Link>

          <Link
            to="/contact"
            className={`relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-semibold transition-colors ${
              location.pathname === '/contact'
                ? 'text-[#0B68F5]'
                : 'text-[#0B1528] hover:text-[#0B68F5]'
            }`}
          >
            Contact
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#0B68F5] transition-opacity ${
                location.pathname === '/contact' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Link>
        </nav>

        {/* Zone 3: Electric Blue Pill CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/book"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1279FF] to-[#085AE3] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(11,104,245,0.58)] transition-all duration-150 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Now</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B1528] shadow-2xs transition-colors hover:border-[#0B68F5]/40 hover:text-[#0B68F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-200/80 bg-white px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'Services', to: '/services' },
              { label: 'Pricing', to: '/pricing' },
              { label: 'About', to: '/about' },
              { label: 'Gallery', to: '/#gallery' },
              { label: 'FAQ', to: '/#faq' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex h-11 items-center rounded-lg px-3 text-base font-semibold transition-colors ${
                  location.pathname === item.to
                    ? 'bg-[#EBF3FF] text-[#0B68F5]'
                    : 'text-[#1E293B] hover:bg-slate-50 hover:text-[#0B68F5]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
