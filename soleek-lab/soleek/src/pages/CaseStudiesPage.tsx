import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/Button';
import { CaseStudyCard } from '@/components/CaseStudyCard';
import { Container } from '@/components/Container';
import { CtaBanner } from '@/components/CtaBanner';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { CASE_STUDIES } from '@/data/caseStudies';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

type FilterCategory = 'All' | 'Web Platforms' | 'Mobile' | 'SaaS & Cloud';

const FILTERS: FilterCategory[] = ['All', 'Web Platforms', 'Mobile', 'SaaS & Cloud'];

export function CaseStudiesPage() {
  useDocumentTitle(
    'Case Studies — Soleek Lab | Demonstration Projects',
    'Explore Soleek Lab demonstration projects across web platforms, mobile applications, and SaaS cloud systems.'
  );

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');

  const filteredStudies = CASE_STUDIES.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  const leadStudy = filteredStudies[0];
  const remainingStudies = filteredStudies.slice(1);

  return (
    <>
      <Section spacing="hero" className="border-b border-[#DCE2EC] bg-[#F3F6FC]">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
                CASE STUDIES
              </p>
              <h1 className="hero-headline mt-3 font-bold text-[#101B38]">
                Some of the digital experiences we build.
              </h1>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#536078]">
                Demonstration examples illustrating our software architecture
                and UI engineering across web platforms, SaaS systems, and
                mobile apps.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1 rounded-lg border border-[#DCE2EC] bg-white p-1"
            >
              {FILTERS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-md px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#1557E8] text-white'
                        : 'text-[#536078] hover:text-[#101B38]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {leadStudy && (
        <Section className="border-b border-[#DCE2EC] bg-white">
          <Container>
            <Reveal>
              <article
                id={leadStudy.id}
                className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#DCE2EC] bg-white lg:grid-cols-12"
              >
                <div className="overflow-hidden border-b border-[#DCE2EC] bg-[#F3F6FC] lg:col-span-7 lg:border-b-0 lg:border-r">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={leadStudy.imageSrc}
                      alt={leadStudy.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 lg:col-span-5 lg:p-9">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#536078]">
                    <span className="font-semibold text-[#1557E8]">
                      {leadStudy.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Demonstration Project</span>
                  </div>

                  <h2 className="mt-2.5 text-[26px] font-bold leading-snug text-[#101B38]">
                    {leadStudy.title}
                  </h2>

                  <p className="mt-3 text-[15px] leading-[1.65] text-[#536078]">
                    {leadStudy.solution}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#DCE2EC] pt-4 text-[14px] text-[#101B38]">
                    {leadStudy.architectureHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1557E8]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {leadStudy.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#DCE2EC] bg-[#F3F6FC] px-2.5 py-1 text-[12px] font-medium text-[#101B38]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Button
                      variant="primary"
                      size="md"
                      to={`/contact?project=${encodeURIComponent(leadStudy.category)}`}
                    >
                      <span>Discuss Similar Project</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          </Container>
        </Section>
      )}

      {remainingStudies.length > 0 && (
        <Section className="bg-[#F3F6FC]">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {remainingStudies.map((study, idx) => (
                <Reveal
                  key={study.id}
                  delayMs={idx * 60}
                  className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <CaseStudyCard
                    item={study}
                    aspectClass={idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CtaBanner />
    </>
  );
}
