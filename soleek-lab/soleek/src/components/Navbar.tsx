import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { BrandLogo } from './BrandLogo';
import { Container } from './Container';

export function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const isServicesActive = pathname.startsWith('/services');
  const isProcessActive = pathname === '/' && hash === '#process';

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpen(false);
          dropdownButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [servicesOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleProcessClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    if (pathname === '/') {
      const target = document.getElementById('process');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#process');
    }
  };

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const handleDropdownKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      if (!servicesOpen) {
        event.preventDefault();
        setServicesOpen(true);
        window.requestAnimationFrame(() => {
          const firstItem = dropdownRef.current?.querySelector<HTMLAnchorElement>(
            'a[role="menuitem"]'
          );
          firstItem?.focus();
        });
      }
    }
  };

  const handleMenuItemKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const items = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]') ?? []
    );
    if (!items.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
      isActive ? 'text-[#1557E8]' : 'text-[#536078] hover:text-[#101B38]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE2EC] bg-white">
      <Container>
        <div className="flex h-[68px] items-center justify-between gap-6">
          {/* Left: Soleek Lab logo */}
          <Link
            to="/"
            aria-label="Soleek Lab Home"
            className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1557E8]"
          >
            <BrandLogo />
          </Link>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <button
                ref={dropdownButtonRef}
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                onKeyDown={handleDropdownKeyDown}
                className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isServicesActive
                    ? 'text-[#1557E8]'
                    : 'text-[#536078] hover:text-[#101B38]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180 text-[#1557E8]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  aria-label="Soleek Lab Services"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                  className="absolute left-1/2 top-full mt-1.5 w-[420px] -translate-x-1/2 rounded-lg border border-[#DCE2EC] bg-white p-1.5 shadow-[0_14px_32px_-12px_rgba(16,27,56,0.14)]"
                >
                  <div className="divide-y divide-[#DCE2EC]/60">
                    {SERVICES.map((service, idx) => (
                      <Link
                        key={service.slug}
                        role="menuitem"
                        to={`/services/${service.slug}`}
                        onKeyDown={(e) => handleMenuItemKeyDown(e, idx)}
                        className="flex items-start gap-3 rounded-md px-3.5 py-2.5 transition-colors hover:bg-[#F3F6FC] focus:bg-[#F3F6FC] focus:outline-none"
                      >
                        <span className="mt-0.5 text-[12px] font-semibold text-[#1557E8] tabular-nums">
                          {service.number}
                        </span>
                        <div>
                          <div className="text-[13.5px] font-semibold text-[#101B38]">
                            {service.title}
                          </div>
                          <div className="text-[12px] text-[#536078]">
                            {service.shortDescription}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="border-t border-[#DCE2EC] px-3.5 py-2">
                    <Link
                      role="menuitem"
                      to="/services"
                      onKeyDown={(e) => handleMenuItemKeyDown(e, SERVICES.length)}
                      className="text-[12.5px] font-semibold text-[#1557E8] hover:underline"
                    >
                      View all services →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/case-studies" className={navLinkClass}>
              Case Studies
            </NavLink>

            <a
              href="/#process"
              onClick={handleProcessClick}
              className={`py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isProcessActive
                  ? 'text-[#1557E8]'
                  : 'text-[#536078] hover:text-[#101B38]'
              }`}
            >
              Our Process
            </a>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right: Start a Project CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden h-[40px] items-center justify-center rounded-lg bg-[#1557E8] px-4 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1146BE] sm:inline-flex"
            >
              Start a Project
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE2EC] bg-white text-[#101B38] transition-colors hover:bg-[#F3F6FC] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto border-t border-[#DCE2EC] bg-white transition-all duration-200 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <Container className="py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#DCE2EC]">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-3.5 text-[16px] font-semibold ${
                  isActive ? 'text-[#1557E8]' : 'text-[#101B38]'
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-3.5 text-[16px] font-semibold ${
                  isActive ? 'text-[#1557E8]' : 'text-[#101B38]'
                }`
              }
            >
              About
            </NavLink>

            <div className="py-2">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`flex w-full items-center justify-between py-2 text-[16px] font-semibold ${
                  isServicesActive ? 'text-[#1557E8]' : 'text-[#101B38]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    mobileServicesOpen ? 'rotate-180 text-[#1557E8]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 flex flex-col space-y-1 pb-2 pl-3">
                  <Link
                    to="/services"
                    onClick={() => setMobileOpen(false)}
                    className="py-1.5 text-[14px] font-semibold text-[#1557E8]"
                  >
                    All Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-[14px] text-[#536078] hover:text-[#101B38]"
                    >
                      {service.number}. {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/case-studies"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-3.5 text-[16px] font-semibold ${
                  isActive ? 'text-[#1557E8]' : 'text-[#101B38]'
                }`
              }
            >
              Case Studies
            </NavLink>

            <a
              href="/#process"
              onClick={handleProcessClick}
              className="py-3.5 text-[16px] font-semibold text-[#101B38]"
            >
              Our Process
            </a>

            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `py-3.5 text-[16px] font-semibold ${
                  isActive ? 'text-[#1557E8]' : 'text-[#101B38]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="mt-6">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex h-[46px] w-full items-center justify-center rounded-lg bg-[#1557E8] text-[15px] font-semibold text-white"
            >
              Start a Project
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
