import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { APP_CONFIG } from '@/config';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory border-t border-ivory/10">
      <div className="mx-auto max-w-editorial px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-block font-sans text-xs font-medium tracking-[0.28em] uppercase text-ivory hover:text-bronze transition-colors"
            >
              {APP_CONFIG.brandName}
            </Link>
            <p className="max-w-sm font-serif text-2xl leading-snug text-ivory/90">
              {APP_CONFIG.positioning}
            </p>
            <p className="text-xs tracking-[0.04em] text-muted">
              {APP_CONFIG.supportingLine}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-muted">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/85">
              {APP_CONFIG.navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-bronze transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/cms-structure"
                  className="text-ivory/65 hover:text-bronze transition-colors duration-200"
                >
                  WordPress CMS Model
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-muted">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm text-ivory/85">
              <li>
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="hover:text-bronze transition-colors duration-200"
                >
                  {APP_CONFIG.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-bronze transition-colors duration-200"
                >
                  Instagram <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={APP_CONFIG.social.vimeo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-bronze transition-colors duration-200"
                >
                  Vimeo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-muted">
          <p className="tabular-figures">
            © {year} 4th Watch Productions. All rights reserved.
          </p>
          <p>
            Prototype showcasing editable WordPress-ready structure. Sample entries are placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
