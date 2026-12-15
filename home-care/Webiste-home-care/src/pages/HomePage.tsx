import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Check, Phone } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { careServices } from '@/data/services';
import { whyChoosePillars } from '@/data/siteContent';
import { siteConfig } from '@/config';
import { TrustBar } from '@/components/TrustBar';
import { ServiceCard } from '@/components/ServiceCard';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { TestimonialSection } from '@/components/TestimonialSection';
import { FinalCtaBanner } from '@/components/FinalCtaBanner';

export function HomePage() {
  useDocumentMeta({
    title: 'GraceWell Home Care | Compassionate In-Home Care in Tulsa, OK',
    description:
      'Compassionate, personalized in-home senior care in Tulsa, Oklahoma and surrounding communities. Request a free home care assessment with GraceWell Home Care.',
    canonicalPath: '/',
  });

  return (
    <>
      {/* Hero Section — Warm Ivory Left, Full-Bleed Caregiver & Senior Portrait Right */}
      <section className="relative overflow-hidden bg-ivory-100">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold-600">
                Tulsa, Oklahoma In-Home Care
              </p>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-tight text-forest-800 leading-[1.07]">
                Care That{' '}
                <span className="relative inline-block">
                  Feels Like Family.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 280 18"
                    fill="none"
                    className="mt-1 w-full max-w-[270px] text-gold-400"
                  >
                    <path
                      d="M3 12C76 4 176 3 277 10"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-pine-700 max-w-xl">
                Compassionate, personalized home care that helps your loved ones live safely,
                comfortably, and confidently at home.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/request-assessment" className="btn-primary">
                  <Calendar className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Request a Free Assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link to="/services" className="btn-secondary">
                  <span>Explore Our Care Services</span>
                </Link>
              </div>

              <div className="mt-8 pt-6 border-t border-ivory-300 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-pine-600">
                <span className="font-medium text-forest-800">
                  Personalized Care. Genuine Compassion. Peace of Mind.
                </span>
                <span className="hidden sm:inline text-ivory-400" aria-hidden="true">
                  |
                </span>
                <span>Serving {siteConfig.serviceArea}</span>
              </div>
            </div>

            {/* Hero Real Photography */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-200 shadow-elevated">
                <img
                  src="/images/hero-caregiver-senior.jpg"
                  alt="Compassionate caregiver in green scrubs smiling and holding an older woman's hand on a sunlit living room sofa"
                  className="h-full w-full object-cover object-top min-h-[320px] lg:min-h-[470px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-forest-950/10 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <TrustBar />

      {/* Introduction Section */}
      <section className="py-16 sm:py-24 bg-ivory-100">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-50 shadow-card">
                <img
                  src="/images/promise-care-companionship.jpg"
                  alt="Smiling caregiver standing beside a happy older gentleman in a sunlit home living area"
                  className="aspect-[16/11] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="editorial-kicker">
                <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
                <span>Our Promise</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-tight">
                Your Family Deserves Care You Can Feel Good About.
              </h2>

              <p className="text-base leading-relaxed text-pine-700">
                Inviting someone into your parent’s or spouse’s home is one of the most personal
                decisions a family makes. At GraceWell Home Care, we believe everyday support should
                feel unhurried, respectful, and deeply human.
              </p>

              <p className="text-base leading-relaxed text-pine-700">
                From morning routines and nourishing meals to specialized memory support and RN
                medication oversight, we partner alongside Tulsa families so loved ones can stay in
                the home they cherish—with steadiness and dignity.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/about" className="btn-primary">
                  <span>Learn More About GraceWell</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/request-assessment"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-gold-600 transition-colors"
                >
                  <span>Schedule a Conversation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-ivory-200/55 border-y border-ivory-300">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <div className="editorial-kicker justify-center">
              <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
              <span>Our Services</span>
              <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-forest-800">
              Care Designed Around Your Loved One.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-pine-700">
              Whether your family needs a few hours of companionship each week or continuous
              around-the-clock support, every care plan is built around individual comfort and
              routine.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {careServices.map((service) => (
              <ServiceCard key={service.slug} service={service} variant="detailed" />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/services" className="btn-primary">
              <span>Explore All Care Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose GraceWell — Deep Forest Green Section with Gold Accents & Care Planning Photo */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-forest-800 text-ivory-50">
        <div className="container-page relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-300">
                <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
                <span>Why GraceWell</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory-50 leading-tight">
                More Than Care. A Relationship Built on Trust.
              </h2>

              <p className="text-base leading-relaxed text-ivory-200">
                Good home care goes far beyond a checklist of tasks. It shows up in patience,
                familiar faces, clear communication, and genuine respect for a lifetime of stories.
              </p>

              <ul className="space-y-4 pt-2">
                {whyChoosePillars.map((pillar) => (
                  <li key={pillar.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400 text-forest-950">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-ivory-50">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ivory-200/90">
                        {pillar.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <Link to="/why-gracewell" className="btn-gold">
                  <span>Why Choose GraceWell</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-forest-600/70 bg-ivory-50 shadow-elevated">
                <img
                  src="/images/why-gracewell-trust.jpg"
                  alt="Nurse clinician warmly reviewing a personalized care plan alongside a smiling older adult on a living room sofa"
                  className="aspect-[16/11] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <HowItWorksSection />

      {/* Family-Focused Section */}
      <section className="py-16 sm:py-24 bg-ivory-50 border-t border-ivory-300">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
              <div className="editorial-kicker">
                <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
                <span>Support For Families</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-tight">
                Peace of Mind for Your Entire Family.
              </h2>

              <p className="text-base leading-relaxed text-pine-700">
                When you are balancing career responsibilities, your own household, or living miles
                away from an aging parent in Tulsa, carrying caregiving alone takes a quiet toll.
                You may worry about missed meals, safety on the stairs, or whether Mom or Dad feels
                lonely during long afternoons.
              </p>

              <p className="text-base leading-relaxed text-pine-700">
                GraceWell steps in as a dependable partner—giving your loved one attentive support
                while restoring your ability to simply be a daughter, son, or spouse again.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn-primary">
                  <Phone className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  <span>Talk to Our Team</span>
                </Link>
                <Link to="/request-assessment" className="btn-secondary">
                  <span>Request a Free Assessment</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-100 shadow-card">
                <img
                  src="/images/family-peace-of-mind.jpg"
                  alt="Adult daughter and caregiver smiling together beside an older mother in a comfortable living room"
                  className="aspect-[16/11] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection />

      {/* Final CTA */}
      <FinalCtaBanner />
    </>
  );
}
