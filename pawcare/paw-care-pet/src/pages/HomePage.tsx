import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Heart,
  HeartHandshake,
  Home,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import { BRAND_CONFIG } from '@/config';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import type { Veterinarian } from '@/types';
import { AppointmentForm } from '@/components/AppointmentForm';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ImageFrame } from '@/components/ImageFrame';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { VetCard } from '@/components/VetCard';
import { VetProfileModal } from '@/components/VetProfileModal';

const WHY_ITEMS = [
  {
    icon: Heart,
    title: 'Caring Veterinary Professionals',
    description:
      'Calm, attentive guidance rooted in kindness and clear communication at every visit.',
  },
  {
    icon: Users,
    title: 'Personalized Attention',
    description:
      'Unhurried appointments tailored around your pet’s age, temperament, and daily routine.',
  },
  {
    icon: Home,
    title: 'Comfortable Environment',
    description:
      'Quiet, welcoming spaces designed to help dogs, cats, and families feel genuinely relaxed.',
  },
  {
    icon: CalendarCheck,
    title: 'Convenient Appointment Requests',
    description:
      'Simple online requests that let you share your pet’s details and preferred visit time in minutes.',
  },
];

const TRUST_ICONS = [Stethoscope, HeartHandshake, ShieldCheck];

export function HomePage() {
  const { siteContent, services, vets, testimonials, faqs } = usePawcareStore();
  const [selectedVet, setSelectedVet] = useState<Veterinarian | null>(null);

  const visibleServices = services.filter((s) => s.active).slice(0, 6);
  const featuredVets = vets.filter((v) => v.featured).slice(0, 3);
  const displayedVets = featuredVets.length > 0 ? featuredVets : vets.slice(0, 3);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-20 h-[28rem] w-[28rem] rounded-full bg-peach/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-peach/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-forest/80">
                {siteContent.heroEyebrow}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-forest">
                {siteContent.heroHeadline}
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                {siteContent.heroSubheadline}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover whitespace-nowrap"
                >
                  Book an Appointment
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-xl border border-forest/25 bg-white/80 px-6 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft whitespace-nowrap"
                >
                  Explore Our Services
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ImageFrame
                src={siteContent.heroImage}
                alt="Friendly veterinarian examining a golden retriever in a bright modern clinic"
                objectPosition="56% 24%"
                className="aspect-[4/3] w-full rounded-[1.75rem] shadow-[0_24px_60px_rgba(37,59,50,0.12)]"
              />
            </div>
          </div>
        </div>

        {/* Full-width Sage Trust Strip */}
        <div className="bg-sage py-5 text-forest">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-3 sm:px-8">
            {BRAND_CONFIG.trustHighlights.map((item, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={item}
                  className="flex items-center justify-center gap-2.5 text-sm font-semibold"
                >
                  <Icon className="h-4.5 w-4.5 shrink-0 stroke-[1.8]" />
                  <span>{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Introduction Section */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={siteContent.introEyebrow}
                title={siteContent.introHeadline}
                subtitle={siteContent.introBody}
                align="left"
              />
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-xl border border-forest/25 px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-ivory"
                >
                  About Us
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ImageFrame
                src={siteContent.introImage}
                alt="Happy dog and calm ginger tabby cat relaxing together on a cream blanket in the Pawcare lounge"
                objectPosition="50% 45%"
                className="aspect-[16/11] w-full rounded-[1.5rem] shadow-[0_18px_42px_rgba(37,59,50,0.08)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section id="services" className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Services"
            title={siteContent.servicesHeadline}
            subtitle={siteContent.servicesSubheadline}
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-xl border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Pawcare */}
      <section className="bg-sage py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest/75">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-forest sm:text-4xl">
              {siteContent.whyHeadline}
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <Icon className="h-6 w-6 stroke-[1.6]" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Veterinary Team */}
      <section id="team" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Vets"
            title={siteContent.teamHeadline}
            subtitle="Fictional sample profiles structured so real clinic biographies and portraits can be added easily."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {displayedVets.map((vet) => (
              <VetCard key={vet.id} vet={vet} onViewProfile={setSelectedVet} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/vets"
              className="inline-flex items-center justify-center rounded-xl border border-forest/20 px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft"
            >
              Meet the Full Team
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Appointment Request Section */}
      <section id="book" className="relative overflow-hidden bg-peach-soft py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-peach/50 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 lg:pt-8">
              <SectionHeading
                eyebrow="Appointment Request"
                title={siteContent.bookingHeadline}
                subtitle={siteContent.bookingSubheadline}
                align="left"
              />
              <div className="mt-8 space-y-3 border-t border-forest/15 pt-6 text-sm text-forest/85">
                <p>
                  <strong className="font-semibold text-forest">Clinic Hours:</strong>{' '}
                  {siteContent.contact.hoursWeekday}
                </p>
                <p className="tabular-nums">
                  <strong className="font-semibold text-forest">Phone:</strong>{' '}
                  {siteContent.contact.phone}
                </p>
                <p>
                  <strong className="font-semibold text-forest">Location:</strong>{' '}
                  {siteContent.contact.addressLine1}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Happy Pets. Happy Families."
            subtitle="Fictional placeholder quotes illustrating how approved client stories will appear."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-[1.25rem] border border-line bg-white p-6"
              >
                <blockquote className="text-sm leading-relaxed text-charcoal/90">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line/80 pt-4">
                  <ImageFrame
                    src={item.avatar}
                    alt={`${item.ownerName} pet photo`}
                    objectPosition={item.avatarPosition ?? '50% 45%'}
                    className="h-11 w-11 shrink-0 rounded-full"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-forest">
                      {item.ownerName}
                    </p>
                    <p className="text-xs text-muted">{item.petLabel}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently Asked Questions"
            subtitle="Helpful answers about requesting a visit, preparing for your appointment, and what to expect."
          />
          <div className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <VetProfileModal vet={selectedVet} onClose={() => setSelectedVet(null)} />
    </>
  );
}
