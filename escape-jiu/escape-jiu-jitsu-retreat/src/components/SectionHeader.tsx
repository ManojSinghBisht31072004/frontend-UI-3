interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeaderProps) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      <p
        className={`text-[12px] font-medium tracking-[0.14em] uppercase ${
          light ? 'text-[#E2DBD0]/85' : 'text-[#8C674E]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-normal tracking-[-0.01em] ${
          light ? 'text-[#F9F7F3]' : 'text-[#1D1C19]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-[1.7] md:text-[16px] ${
            light ? 'text-[#F9F7F3]/80' : 'text-[#5B564D]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
