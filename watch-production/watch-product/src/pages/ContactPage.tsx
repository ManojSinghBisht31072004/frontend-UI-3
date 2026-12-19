import { APP_CONFIG } from '@/config';
import { siteContent } from '@/data/siteContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ContactForm } from '@/components/ContactForm';

export function ContactPage() {
  useDocumentTitle('Contact — 4th Watch Productions');

  return (
    <div className="bg-obsidian text-ivory pt-28 md:pt-36 pb-24">
      <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-bronze">
              {siteContent.contactSection.label}
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl font-normal leading-[1.02] text-ivory">
              {siteContent.contactSection.headline}
            </h1>
            <p className="text-base leading-relaxed text-ivory/75 max-w-md">
              {siteContent.contactSection.supportingCopy}
            </p>

            <div className="pt-10 border-t border-ivory/15 space-y-6 text-sm">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                  Direct Inquiries
                </p>
                <a
                  href={`mailto:${APP_CONFIG.contactEmail}`}
                  className="mt-1.5 inline-block text-ivory hover:text-bronze transition-colors"
                >
                  {APP_CONFIG.contactEmail}
                </a>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                  Production Base
                </p>
                <p className="mt-1.5 text-ivory/80">
                  {siteContent.contactSection.locationLabel}
                </p>
              </div>
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
                  Response Window
                </p>
                <p className="mt-1.5 text-ivory/80">
                  {siteContent.contactSection.responseWindow}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm tone="dark" />
          </div>
        </div>
      </div>
    </div>
  );
}
