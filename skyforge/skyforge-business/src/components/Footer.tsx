import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { BrandLogo } from '@/src/components/BrandLogo';
import { SITE_CONFIG } from '@/src/config';
import { SERVICES } from '@/src/data/siteData';
import type { LegalDocType } from '@/src/types';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const socialIcon = (key: (typeof SITE_CONFIG.social)[number]['key']) => {
    switch (key) {
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'twitter':
        return <Twitter className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      case 'mail':
        return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#08142E] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="SKYFORGE Home">
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  aria-label={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-[#397BFA]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#397BFA]"
                >
                  {socialIcon(item.key)}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/approach" className="text-slate-400 transition-colors hover:text-white">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services?service=${service.id}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{SITE_CONFIG.contact.location}</span>
              </li>
              <li className="pt-1">
                <Link
                  to="/contact?tab=support"
                  className="text-sm font-medium text-[#60A5FA] transition-colors hover:text-[#93C5FD]"
                >
                  Request Technical Support →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
            </span>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">
              ·
            </span>
            <span>Prototype with editable placeholder content</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#397BFA] rounded"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#397BFA] rounded"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
