import { Link } from 'react-router-dom';
import type { PackageOption } from '@/src/types/retreat';
import { EditorialImage } from '@/src/components/EditorialImage';

interface PackageCardProps {
  pkg: PackageOption;
  featured?: boolean;
  compact?: boolean;
}

export function PackageCard({ pkg, featured = false, compact = false }: PackageCardProps) {
  if (compact) {
    return (
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-[#FBF9F5] transition-all duration-300 hover:shadow-[0_12px_32px_-20px_rgba(29,28,25,0.28)] ${
          featured ? 'border-[#1D1C19]/25' : 'border-[#E2DBD0]'
        }`}
      >
        <EditorialImage
          src={pkg.image}
          alt={pkg.imageAlt}
          aspectClassName="aspect-[16/11]"
          objectPosition={pkg.imagePosition}
          fallbackTitle={pkg.name}
        />

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-sans text-[12px] font-semibold tracking-[0.08em] uppercase text-[#1D1C19]">
            {pkg.name}
          </h3>
          <p className="mt-1 text-[11px] text-[#8C674E]">{pkg.pricePlaceholder}</p>

          <ul className="mt-3.5 space-y-1.5 text-[12px] leading-[1.45] text-[#5B564D]">
            {pkg.highlights.slice(0, 4).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#8C674E]/75" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <Link
              to={`/booking?package=${pkg.id}`}
              className="inline-flex min-h-[38px] w-full items-center justify-center rounded-md border border-[#CFC6B8] bg-[#F2EDE4]/70 px-4 py-2 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#1D1C19] transition-colors duration-200 hover:border-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#F9F7F3]"
            >
              Inquire / Reserve
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-[0_12px_32px_-20px_rgba(29,28,25,0.25)] ${
        featured
          ? 'border-[#1D1C19]/30 bg-[#FBF9F5]'
          : 'border-[#E2DBD0] bg-[#FBF9F5]'
      }`}
    >
      <EditorialImage
        src={pkg.image}
        alt={pkg.imageAlt}
        aspectClassName="aspect-[16/10]"
        objectPosition={pkg.imagePosition}
        fallbackTitle={pkg.name}
      />

      <div className="flex flex-1 flex-col p-7 md:p-8">
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C674E]">
          {pkg.tierLabel}
        </p>
        <h3 className="mt-2 font-display text-[30px] leading-[1.12] font-medium text-[#1D1C19]">
          {pkg.name}
        </h3>
        <p className="mt-3 text-[14px] leading-[1.68] text-[#5B564D]">{pkg.summary}</p>

        <div className="mt-6 border-t border-b border-[#E2DBD0] py-4">
          <p className="font-display text-[22px] font-medium text-[#1D1C19] tabular-nums">
            {pkg.pricePlaceholder}
          </p>
          <p className="mt-1 text-[12px] text-[#7A7368]">{pkg.priceNote}</p>
        </div>

        <p className="mt-5 text-[12px] leading-[1.55] text-[#5B564D]">
          {pkg.accommodationType}
        </p>

        <ul className="mt-5 space-y-2 text-[13px] leading-[1.55] text-[#3A3732]">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[#4E5A47]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <p className="mb-4 text-[12px] text-[#7A7368]">{pkg.availabilityLabel}</p>
          <Link
            to={`/booking?package=${pkg.id}`}
            className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
              featured
                ? 'bg-[#1D1C19] text-[#F9F7F3] hover:bg-[#4E5A47]'
                : 'border border-[#1D1C19]/40 text-[#1D1C19] hover:border-[#1D1C19] hover:bg-[#1D1C19] hover:text-[#F9F7F3]'
            }`}
          >
            Inquire / Reserve
          </Link>
        </div>
      </div>
    </article>
  );
}
