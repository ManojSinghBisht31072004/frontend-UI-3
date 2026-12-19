interface SectionHeadingProps {
  label: string;
  headline: string;
  note?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeading({
  label,
  headline,
  note,
  tone = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const labelColor = tone === 'dark' ? 'text-bronze' : 'text-bronze-dark';
  const headingColor = tone === 'dark' ? 'text-ivory' : 'text-obsidian';
  const noteColor = tone === 'dark' ? 'text-muted' : 'text-obsidian/65';
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl space-y-4 ${alignment}`}>
      <p
        className={`font-sans text-[11px] font-medium tracking-[0.24em] uppercase ${labelColor}`}
      >
        {label}
      </p>
      <h2
        className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-[-0.015em] ${headingColor}`}
      >
        {headline}
      </h2>
      {note && (
        <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${noteColor}`}>
          {note}
        </p>
      )}
    </div>
  );
}
