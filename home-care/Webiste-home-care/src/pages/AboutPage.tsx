import { Link } from 'react-router-dom';
import { ArrowRight, Heart, MapPin, Shield } from 'lucide-react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { siteConfig } from '@/config';
import { PageHero } from '@/components/PageHero';
import { FinalCtaBanner } from '@/components/FinalCtaBanner';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us | GraceWell Home Care in Tulsa, OK',
    description:
      'Learn about GraceWell Home Care, our family-centered approach to in-home senior care, and our commitment to serving Tulsa, Oklahoma and surrounding communities.',
    canonicalPath: '/about',
  });

  return (
    <>
      <PageHero
        kicker="About GraceWell"
        title="Compassionate Care Built Around Home, Family, and Dignity."
        description="GraceWell Home Care serves older adults and families across Tulsa, Oklahoma with personalized in-home support grounded in patience, warmth, and trust."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        actions={
          <>
            <Link to="/request-assessment" className="btn-primary">
              <span>Request a Free Assessment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn-secondary">
              <span>Explore Our Services</span>
            </Link>
          </>
        }
      />

      <section className="py-16 sm:py-20 bg-ivory-100">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-50 shadow-card">
                <img
                  src="/images/promise-care-companionship.jpg"
                  alt="Warm caregiver interaction reflecting GraceWell's personal approach to home care"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="editorial-kicker">
                <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-800 leading-tight">
                Because Home Is More Than an Address.
              </h2>
              <p className="text-base leading-relaxed text-pine-700">
                For most older adults, home holds decades of memories—morning light in the kitchen,
                a favorite chair, familiar neighbors, and a lifetime of independence. When daily
                tasks begin to feel heavier, leaving home shouldn’t be the only option.
              </p>
              <p className="text-base leading-relaxed text-pine-700">
                We created GraceWell Home Care to give Tulsa families a steadier, warmer path
                forward: thoughtful caregivers who listen closely, respect lifelong routines, and
                treat every client with the attentiveness we would want for our own parents.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-ivory-200/60 border-y border-ivory-300">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="editorial-kicker">
              <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
              <span>Our Core Values</span>
            </div>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-forest-800">
              How We Care for Every Family
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-forest-800">
                Genuine Human Warmth
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-pine-700">
                Practical help matters, and so does how it feels. We prioritize unhurried visits,
                kind conversation, and steady encouragement.
              </p>
            </div>

            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-forest-800">
                Respect for Independence
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-pine-700">
                We work alongside your loved one—supporting safety, nutrition, and daily comfort
                while honoring their personal preferences.
              </p>
            </div>

            <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7 shadow-card">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-800">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold text-forest-800">
                Local Tulsa Commitment
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-pine-700">
                We are proud to support seniors and adult children across{' '}
                {siteConfig.surroundingCommunities.join(', ')} with responsive local leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
