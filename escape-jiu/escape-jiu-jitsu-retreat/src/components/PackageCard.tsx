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
        className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-[#F8F5EE] transition-all duration-300 hover:shadow-[0_14px_34px_-22px_rgba(44,42,34,0.34)] ${
          featured ? 'border-[#A89068]/55' : 'border-[#DDD4C4]'
        }`}
      >
        <EditorialImage
          src={pkg.image}
          alt={pkg.imageAlt}
          aspectClassName="aspect-[16/10]"
          objectPosition={pkg.imagePosition}
          fallbackTitle={pkg.name}
        />

        <div className="flex flex-1 flex-col p-6">
          <p className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#8C7550]">
            {pkg.tierLabel.replace(' · Editable Placeholder', '')}
          </p>
          <h3 className="mt-1.5 font-display text-[26px] leading-[1.12] font-medium text-[#1A1916]">
            {pkg.name}
          </h3>
          <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5B564C]">{pkg.summary}</p>
          <p className="mt-4 border-t border-[#E5DEC9] pt-3.5 text-[12px] text-[#7A7366] tabular-nums">
            {pkg.pricePlaceholder} · TBC
          </p>

          <div className="mt-auto pt-5">
            <Link
              to={`/booking?package=${pkg.id}`}
              className={`inline-flex min-h-[40px] items-center justify-center rounded-md px-5 py-2 text-[10.5px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 ${
                featured
                  ? 'bg-[#A89068] text-[#1A1916] hover:bg-[#8C7550] hover:text-[#F8F5EE]'
                  : 'bg-[#8F7B58] text-[#F8F5EE] hover:bg-[#2C2A22]'
              }`}
            >
              Inquire
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-[0_14px_34px_-22px_rgba(44,42,34,0.3)] ${
        featured
          ? 'border-[#A89068]/60 bg-[#F8F5EE]'
          : 'border-[#DDD4C4] bg-[#F8F5EE]'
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
        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8C7550]">
          {pkg.tierLabel}
        </p>
        <h3 className="mt-2 font-display text-[30px] leading-[1.12] font-medium text-[#1A1916]">
          {pkg.name}
        </h3>
        <p className="mt-3 text-[14px] leading-[1.68] text-[#5B564C]">{pkg.summary}</p>

        <div className="mt-6 border-t border-b border-[#E5DEC9] py-4">
          <p className="font-display text-[22px] font-medium text-[#1A1916] tabular-nums">
            {pkg.pricePlaceholder}
          </p>
          <p className="mt-1 text-[12px] text-[#7A7366]">{pkg.priceNote}</p>
        </div>

        <p className="mt-5 text-[12px] leading-[1.55] text-[#5B564C]">
          {pkg.accommodationType}
        </p>

        <ul className="mt-5 space-y-2 text-[13px] leading-[1.55] text-[#3A3732]">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[#8C7550]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <p className="mb-4 text-[12px] text-[#7A7366]">{pkg.availabilityLabel}</p>
          <Link
            to={`/booking?package=${pkg.id}`}
            className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-md px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 ${
              featured
                ? 'bg-[#2C2A22] text-[#F8F5EE] hover:bg-[#8C7550]'
                : 'bg-[#A89068] text-[#1A1916] hover:bg-[#2C2A22] hover:text-[#F8F5EE]'
            }`}
          >
            Inquire / Reserve
          </Link>
        </div>
      </div>
    </article>
  );
}
