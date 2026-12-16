import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '@/config';
import { SERVICES } from '@/data/services';
import { BrandLogo } from './BrandLogo';
import { Container } from './Container';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D2459] text-white">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 lg:pr-8">
            <Link to="/" aria-label="Soleek Lab Home" className="inline-block">
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-white/75">
              Soleek Lab designs and builds custom web applications, mobile
              apps, SaaS platforms, and dependable cloud software for growing
              businesses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[13px] text-white/80">
              {SITE_CONFIG.socialLinks.map((social) => (
                <Link
                  key={social.label}
                  to="/contact"
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/60">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="transition-colors hover:text-white">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/#process" className="transition-colors hover:text-white">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/60">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/60">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
              <li>{SITE_CONFIG.contactEmailPlaceholder}</li>
              <li className="text-white/75">{SITE_CONFIG.contactPhonePlaceholder}</li>
              <li className="text-white/75">{SITE_CONFIG.officeLocationPlaceholder}</li>
            </ul>
            <p className="mt-4 text-[12px] text-white/55">
              Update contact placeholders in <code className="text-white/80">src/config.ts</code>.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-[13px] text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/services" className="transition-colors hover:text-white">
              Services
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Start a Project
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
