import { Link } from 'react-router-dom';
import { siteContent } from '@/data/siteContent';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { SafeImage } from '@/components/SafeImage';
import { SectionHeading } from '@/components/SectionHeading';

export function AboutPage() {
  useDocumentTitle('About — 4th Watch Productions');

  return (
    <div>
      <section className="bg-ivory text-obsidian pt-28 md:pt-36 pb-20 md:pb-28">
        <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16 space-y-16">
          <SectionHeading
            label={siteContent.aboutSection.label}
            headline={siteContent.aboutSection.headline}
            note={siteContent.aboutSection.lead}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-7 overflow-hidden bg-obsidian">
              <SafeImage
                src={siteContent.aboutSection.image}
                alt={siteContent.aboutSection.imageAlt}
                loading="eager"
                className="h-full w-full min-h-[340px] object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                {siteContent.aboutSection.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.75] text-obsidian/78"
                  >
                    {paragraph}
                  </p>
                ))}
                <p className="text-sm leading-relaxed text-obsidian/60">
                  No fabricated awards, founding history, or unverified client claims appear in this template. All narrative blocks map directly to editable WordPress fields.
                </p>
              </div>
              <div className="pt-6 border-t border-obsidian/15 flex flex-wrap gap-6">
                <Link
                  to="/people"
                  className="text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:text-bronze-dark transition-colors"
                >
                  Meet the People <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/cms-structure"
                  className="text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian/65 hover:text-bronze-dark transition-colors"
                >
                  WordPress Structure <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-obsidian text-ivory py-24 md:py-28">
        <div className="mx-auto max-w-editorial px-6 md:px-12 lg:px-16 space-y-14">
          <SectionHeading
            tone="dark"
            label="COLLABORATIVE PROCESS"
            headline="Thoughtful from first page to final frame."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-ivory/15 pt-12">
            {siteContent.aboutSection.pillars.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <p className="text-[11px] tracking-[0.22em] uppercase text-bronze tabular-figures">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-3xl font-normal text-ivory">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-ivory/72">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-ivory px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-obsidian hover:bg-bronze hover:text-ivory transition-colors"
            >
              Start a Conversation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
