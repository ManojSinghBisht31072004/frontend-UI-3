import { Link } from 'react-router-dom';
import { Heart, Leaf, MessageCircleHeart, ShieldCheck } from 'lucide-react';
import { usePawcareStore } from '@/hooks/usePawcareStore';
import { ImageFrame } from '@/components/ImageFrame';
import { SectionHeading } from '@/components/SectionHeading';

const VALUES = [
  {
    icon: Heart,
    title: 'Kindness First',
    body: 'Gentle handling and patient pacing help nervous companions settle in without rushing.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Clear Conversations',
    body: 'We explain observations and everyday care options in straightforward, reassuring language.',
  },
  {
    icon: Leaf,
    title: 'Calm Spaces',
    body: 'Natural light, soft materials, and quiet waiting corners keep clinic visits comfortable.',
  },
  {
    icon: ShieldCheck,
    title: 'Thoughtful Continuity',
    body: 'Preventive care, grooming, and wellness guidance come together under one roof.',
  },
];

export function AboutPage() {
  const { siteContent } = usePawcareStore();

  return (
    <>
      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Pawcare"
                title="Built Around Calm Care and Lasting Trust."
                subtitle={siteContent.introBody}
                align="left"
              />
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Whether you are introducing a new puppy, keeping a senior cat comfortable,
                or booking a gentle grooming session, our goal stays the same: treat every
                pet like a welcomed member of the family and make requesting care simple
                for owners.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-hover"
                >
                  Book an Appointment
                </Link>
                <Link
                  to="/vets"
                  className="inline-flex items-center justify-center rounded-xl border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft"
                >
                  Meet Our Vets
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ImageFrame
                src="/images/intro-dog-cat.png"
                alt="Dog and ginger cat relaxing side-by-side inside the Pawcare lounge"
                className="aspect-[16/11] w-full rounded-[1.5rem] shadow-[0_20px_50px_rgba(37,59,50,0.1)]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Four Principles That Guide Every Visit."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-[1.25rem] border border-line bg-ivory/70 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-soft text-forest">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-forest">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{val.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sage-soft py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <ImageFrame
              src="/images/vet-cat-checkup.png"
              alt="Veterinarian gently checking a calm tabby cat"
              className="aspect-[16/10] w-full rounded-[1.5rem]"
              objectPosition="50% 28%"
            />
            <ImageFrame
              src="/images/pet-grooming.png"
              alt="Groomer carefully brushing a small cream dog in a bright salon"
              className="aspect-[16/10] w-full rounded-[1.5rem]"
              objectPosition="50% 28%"
            />
          </div>
        </div>
      </section>
    </>
  );
}
