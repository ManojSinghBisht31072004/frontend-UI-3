import { Link } from 'react-router-dom';
import { Clock, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { BrandLogo } from '@/components/Navbar';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 pb-7 lg:px-8">
        {/* Top Utility Row matching Screenshot 3 */}
        <div className="grid items-center gap-7 pb-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Logo */}
          <div className="lg:col-span-3">
            <Link to="/" aria-label={SITE_CONFIG.name} className="inline-block">
              <BrandLogo />
            </Link>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 lg:col-span-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0B68F5]">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                className="font-mono text-sm font-bold text-[#0B1528] transition-colors hover:text-[#0B68F5]"
              >
                {SITE_CONFIG.phone}
              </a>
              <p className="text-xs text-[#64748B]">Call Us (Editable)</p>
            </div>
          </div>

          {/* Service Area */}
          <div className="flex items-center gap-3 lg:col-span-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0B68F5]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1528]">Serving Your Area</p>
              <p className="text-xs text-[#64748B]">Mobile Service</p>
            </div>
          </div>

          {/* Business Hours */}
          <div className="flex items-center gap-3 lg:col-span-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBF3FF] text-[#0B68F5]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#0B1528]">Mon – Sat: 8AM – 8PM</p>
              <p className="text-xs text-[#64748B]">Flexible Hours</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-2 lg:text-right">
            <p className="text-xs font-bold text-[#0B1528]">Follow Us:</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 lg:justify-end">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-8 items-center justify-center rounded-full bg-[#0B1528] px-3 text-[11px] font-semibold text-white transition-colors hover:bg-[#0B68F5]"
                >
                  {social.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Hairline Navigation & Legal Row */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-5 text-xs text-[#64748B] md:flex-row">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 font-semibold text-[#334155]"
          >
            <Link to="/" className="transition-colors hover:text-[#0B68F5]">
              Home
            </Link>
            <Link to="/services" className="transition-colors hover:text-[#0B68F5]">
              Services
            </Link>
            <Link to="/pricing" className="transition-colors hover:text-[#0B68F5]">
              Pricing
            </Link>
            <Link to="/about" className="transition-colors hover:text-[#0B68F5]">
              About
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#0B68F5]">
              Contact
            </Link>
            <Link to="/book" className="text-[#0B68F5] hover:text-[#0854CC]">
              Book Now
            </Link>
          </nav>

          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
