import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config';
import { SERVICES } from '@/data/services';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#192416] text-[#E4E0D5]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="Solid Base Renovation Home">
              <Logo variant="light" />
            </Link>
            <p className="text-[13px] leading-[1.7] text-[#C4CCB8] max-w-[300px]">
              Your trusted renovation partner in {SITE_CONFIG.serviceRegion}.
              Quality, reliability, and architectural care in every project.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#C4CCB8]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[13px] text-[#C4CCB8]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-[13px] text-[#C4CCB8]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#94A188] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#94A188] shrink-0 mt-0.5" />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#94A188] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.locationLabel}</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-1">
            <h3 className="font-sans text-[13px] font-semibold text-white tracking-wide mb-4">
              Follow Us
            </h3>
            {SITE_CONFIG.socialLinks.length > 0 ? (
              <ul className="space-y-2 text-[13px] text-[#C4CCB8]">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[12px] leading-relaxed text-[#94A188]">
                Social links added upon owner confirmation.
              </p>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#94A188]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
