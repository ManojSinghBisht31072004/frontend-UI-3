import { ContactForm } from '@/components/ContactForm';
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { SITE_CONFIG } from '@/config';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { useSearchParams } from 'react-router-dom';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Initial Project Review',
    description:
      'We review your project scope, goals, and timeline before setting up an introductory discussion.',
  },
  {
    step: '02',
    title: 'Architecture & Plan',
    description:
      'We outline recommended technologies, deliverables, and realistic project milestones.',
  },
  {
    step: '03',
    title: 'Kickoff & Delivery',
    description:
      'Once aligned, your design and engineering team begins iterative execution.',
  },
];

export function ContactPage() {
  useDocumentTitle(
    'Contact Soleek Lab — Start a Project',
    "Have a project in mind? Tell us what you're planning. Let's discuss how we can help."
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <Section spacing="hero" className="bg-[#F3F6FC] pb-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#1557E8]">
            CONTACT US
          </p>
          <h1 className="hero-headline mt-3 font-bold text-[#101B38]">
            Have a project in mind?
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-[#536078]">
            Tell us what you&apos;re planning. Let&apos;s discuss how we can
            help.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ContactForm initialProjectType={initialService} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-[#DCE2EC] bg-white p-6">
              <h2 className="text-[16px] font-bold text-[#101B38]">
                What Happens Next
              </h2>
              <div className="mt-4 space-y-4">
                {NEXT_STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <span className="mt-0.5 text-[12px] font-bold text-[#1557E8] tabular-nums">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-bold text-[#101B38]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#536078]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#DCE2EC] bg-white p-6">
              <h2 className="text-[16px] font-bold text-[#101B38]">
                Contact Details
              </h2>
              <dl className="mt-4 space-y-3 text-[14px]">
                <div>
                  <dt className="text-[12px] text-[#536078]">Email</dt>
                  <dd className="font-semibold text-[#101B38]">
                    {SITE_CONFIG.contactEmailPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#536078]">Phone</dt>
                  <dd className="font-medium text-[#101B38]">
                    {SITE_CONFIG.contactPhonePlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#536078]">Location</dt>
                  <dd className="font-medium text-[#101B38]">
                    {SITE_CONFIG.officeLocationPlaceholder}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-[#DCE2EC] pt-3 text-[12px] text-[#536078]">
                Contact placeholders are editable in{' '}
                <code className="text-[#101B38]">src/config.ts</code>.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
