import { Link } from 'react-router-dom';
import { Github, Mail, MapPin, Phone, Play, Share2 } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { APP_CONFIG } from '@/config';
import { SERVICES } from '@/data/services';
import { useLanguage } from '@/hooks/useLanguage';
import type { NavKey } from '@/types/language';

const FOOTER_NAV: Array<{ key: NavKey; path: string }> = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'projects', path: '/projects' },
  { key: 'contact', path: '/contact' },
];

export function Footer() {
  const { language, t, localizedPath } = useLanguage();

  return (
    <footer className="bg-[#071934] text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to={localizedPath('/')}
              className="inline-flex items-center focus-visible:rounded-md"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-[240px] text-[14px] leading-relaxed text-[#CBD5E1]">
              {t.footer.description}
            </p>
            <div className="mt-5 flex items-center gap-2.5" aria-label={t.footer.socialLabel}>
              <a
                href={APP_CONFIG.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <span className="text-[11px] font-bold" style={{ fontFamily: 'var(--font-latin)' }}>
                  in
                </span>
              </a>
              <a
                href={APP_CONFIG.social.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              </a>
              <a
                href={APP_CONFIG.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#0F6FFF]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.key}>
                  <Link
                    to={localizedPath(item.path)}
                    className="text-[14px] text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">
              {t.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={localizedPath(`/services?tab=${service.id}`)}
                    className="text-[14px] text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {service.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white">
              {t.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#CBD5E1]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  dir="ltr"
                  className="bidi-isolate transition-colors hover:text-white"
                >
                  {APP_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                <a
                  href={`tel:${APP_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                  dir="ltr"
                  className="bidi-isolate tabular-nums transition-colors hover:text-white"
                >
                  {APP_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
                <span>
                  {language === 'ar'
                    ? APP_CONFIG.contact.footerLocationAr
                    : APP_CONFIG.contact.footerLocationEn}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p dir="auto">{t.footer.copyright}</p>
          <div className="flex items-center gap-3">
            <Link to={localizedPath('/about')} className="transition-colors hover:text-white">
              {t.footer.privacyPolicy}
            </Link>
            <span aria-hidden="true" className="text-white/25">|</span>
            <Link to={localizedPath('/contact')} className="transition-colors hover:text-white">
              {t.footer.termsConditions}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
