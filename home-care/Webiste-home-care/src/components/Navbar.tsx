import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Calendar, ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { careServices } from '@/data/services';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      isActive
        ? 'text-forest-800 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-gold-400 after:rounded-full'
        : 'text-pine-700 hover:text-forest-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300/80 bg-ivory-100/95 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          aria-label="GraceWell Home Care home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 rounded-lg"
        >
          <Logo />
        </Link>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <div className="inline-flex items-center gap-1">
              <NavLink to="/services" className={navLinkClass}>
                Our Services
              </NavLink>
              <button
                type="button"
                aria-expanded={servicesDropdownOpen}
                aria-label="Toggle care services menu"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                className="p-1 text-pine-700 hover:text-forest-800 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {servicesDropdownOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 rounded-2xl border border-ivory-300 bg-ivory-50 p-2 shadow-elevated">
                <Link
                  to="/services"
                  className="block rounded-xl px-3.5 py-2.5 text-xs font-semibold tracking-wide text-forest-800 hover:bg-ivory-200/70 transition-colors"
                >
                  View All Care Services
                </Link>
                <div className="my-1 border-t border-ivory-200" />
                {careServices.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="block rounded-xl px-3.5 py-2 text-sm text-pine-700 hover:bg-ivory-200/70 hover:text-forest-800 transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/why-gracewell" className={navLinkClass}>
            Why GraceWell
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/request-assessment"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-forest-950 shadow-sm transition-colors duration-200 hover:bg-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-100 whitespace-nowrap shrink-0"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Request a Free Assessment</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ivory-300 bg-ivory-50 text-forest-800 lg:hidden hover:bg-ivory-200 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-ivory-300 bg-ivory-50 lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              className="rounded-xl px-4 py-3 text-base font-medium text-pine-900 hover:bg-ivory-200"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className="rounded-xl px-4 py-3 text-base font-medium text-pine-900 hover:bg-ivory-200"
            >
              About Us
            </NavLink>
            <NavLink
              to="/services"
              className="rounded-xl px-4 py-3 text-base font-medium text-pine-900 hover:bg-ivory-200"
            >
              Our Services
            </NavLink>
            <div className="ml-4 flex flex-col border-l border-ivory-300 pl-3">
              {careServices.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="rounded-lg px-3 py-2 text-sm text-pine-700 hover:bg-ivory-200 hover:text-forest-800"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
            <NavLink
              to="/why-gracewell"
              className="rounded-xl px-4 py-3 text-base font-medium text-pine-900 hover:bg-ivory-200"
            >
              Why GraceWell
            </NavLink>
            <NavLink
              to="/contact"
              className="rounded-xl px-4 py-3 text-base font-medium text-pine-900 hover:bg-ivory-200"
            >
              Contact
            </NavLink>
            <div className="mt-3 pt-3 border-t border-ivory-200">
              <Link to="/request-assessment" className="btn-gold w-full justify-center">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Request a Free Assessment</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
