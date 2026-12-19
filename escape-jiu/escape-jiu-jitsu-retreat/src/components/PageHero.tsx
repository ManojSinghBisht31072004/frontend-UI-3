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
      <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[#1D1C19] pt-28 pb-16 md:min-h-[60vh] md:pb-20">
        <img
          src={image}
          alt={imageAlt}
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover opacity-78"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#161513]/85 via-[#161513]/45 to-[#161513]/30"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 md:px-10 lg:px-14">
          <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#E2DBD0]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] font-normal text-[#F9F7F3]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#F5F1EA]/85 md:text-[17px]">
            {description}
          </p>
          {meta && (
            <p className="mt-6 text-[12px] tracking-[0.12em] uppercase text-[#D8CFC0]">
              {meta}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-[#E2DBD0] bg-[#F2EDE4] pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="mx-auto max-w-[1380px] px-6 md:px-10 lg:px-14">
        <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#8C674E]">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.05] font-normal text-[#1D1C19]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#5B564D] md:text-[17px]">
          {description}
        </p>
        {meta && (
          <p className="mt-6 text-[12px] tracking-[0.12em] uppercase text-[#7A7368]">
            {meta}
          </p>
        )}
      </div>
    </section>
  );
}
