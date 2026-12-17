import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { Logo } from './Logo';

export const Navigation: React.FC = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
      isActive
        ? 'text-[#26351C] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#26351C]'
        : 'text-[#292A24] hover:text-[#26351C]'
    }`;

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5ED]/95 backdrop-blur-sm border-b border-[#E4E0D5]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[68px] flex items-center justify-between gap-6">
        <Link to="/" aria-label="Solid Base Renovation Home" className="shrink-0">
          <Logo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7"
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
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isServicesActive
                  ? 'text-[#26351C] underline underline-offset-4 decoration-[1.5px]'
                  : 'text-[#292A24] hover:text-[#26351C]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-64">
                <div className="bg-white border border-[#E4E0D5] rounded-sm shadow-lg py-2">
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-[13px] font-semibold text-[#26351C] border-b border-[#E4E0D5] hover:bg-[#F7F5ED] transition-colors"
                  >
                    All Renovation Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/${service.slug}`}
                      className="block px-4 py-2 text-[13px] text-[#292A24] hover:bg-[#F7F5ED] hover:text-[#26351C] transition-colors"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/reviews" className={navLinkClass}>
            Reviews
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/estimate"
            className="hidden sm:inline-flex items-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[13px] font-medium px-5 py-2.5 rounded-sm transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get a Free Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#E4E0D5] bg-white text-[#292A24] hover:bg-[#EFEBDF] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F5ED] border-t border-[#E4E0D5] px-5 py-5 space-y-1 max-h-[82vh] overflow-y-auto">
          <NavLink
            to="/"
            end
            className="block py-2.5 text-[15px] font-medium text-[#292A24] border-b border-[#E4E0D5]/70"
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className="block py-2.5 text-[15px] font-medium text-[#292A24] border-b border-[#E4E0D5]/70"
          >
            About
          </NavLink>

          <div className="py-2.5 border-b border-[#E4E0D5]/70">
            <Link
              to="/services"
              className="block text-[15px] font-medium text-[#26351C] mb-2"
            >
              Services
            </Link>
            <div className="pl-3 space-y-1.5">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className="block py-1 text-[14px] text-[#5C5E54] hover:text-[#26351C]"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/projects"
            className="block py-2.5 text-[15px] font-medium text-[#292A24] border-b border-[#E4E0D5]/70"
          >
            Projects
          </NavLink>
          <NavLink
            to="/reviews"
            className="block py-2.5 text-[15px] font-medium text-[#292A24] border-b border-[#E4E0D5]/70"
          >
            Reviews
          </NavLink>
          <NavLink
            to="/contact"
            className="block py-2.5 text-[15px] font-medium text-[#292A24] border-b border-[#E4E0D5]/70"
          >
            Contact
          </NavLink>

          <div className="pt-4">
            <Link
              to="/estimate"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#26351C] hover:bg-[#192416] text-white text-[14px] font-medium px-5 py-3 rounded-sm transition-colors"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
