interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  meta?: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  meta,
  image,
  imageAlt = '',
}: PageHeroProps) {
  if (image) {
    return (
      <section className="relative flex min-h-[56vh] items-end overflow-hidden bg-[#23211B] pt-32 pb-16 md:min-h-[62vh] md:pb-20">
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-72"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#191812]/88 via-[#23211B]/45 to-[#191812]/35"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-12">
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#D8C6A5]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.6rem,5vw,4.35rem)] leading-[1.03] font-normal tracking-[-0.015em] text-[#F8F5EE]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.72] text-[#F0EAE0]/88 md:text-[17px]">
            {description}
          </p>
          {meta && (
            <p className="mt-6 text-[11px] tracking-[0.16em] uppercase text-[#D8C6A5]/85">
              {meta}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-[#E5DEC9] bg-[#EDE8DC] pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10 lg:px-12">
        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8C7550]">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[1.04] font-normal tracking-[-0.015em] text-[#1A1916]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.72] text-[#5B564C] md:text-[17px]">
          {description}
        </p>
        {meta && (
          <p className="mt-6 text-[11px] tracking-[0.16em] uppercase text-[#7A7366]">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
