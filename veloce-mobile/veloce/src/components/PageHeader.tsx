interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
}

export function PageHeader({ kicker, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200/80 bg-gradient-to-b from-[#EEF5FF] via-[#F6F9FF] to-white pt-28 pb-14 lg:pt-36 lg:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#0B68F5]">
              {kicker}
            </span>
            <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-[#0B68F5]/35" />
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-5xl sm:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
