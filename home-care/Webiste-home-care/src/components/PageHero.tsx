import { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/Breadcrumbs';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs: { label: string; to?: string }[];
  actions?: ReactNode;
}

export function PageHero({
  kicker,
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeroProps) {
  return (
    <section className="border-b border-ivory-300 bg-gradient-to-b from-ivory-200/75 to-ivory-100 py-14 sm:py-20">
      <div className="container-page">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl">
          <div className="editorial-kicker mb-3">
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            <span>{kicker}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-forest-800 leading-[1.12]">
            {title}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-pine-700 max-w-2xl">
            {description}
          </p>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
