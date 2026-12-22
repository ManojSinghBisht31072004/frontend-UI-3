import { BRAND_CONFIG } from '@/config';

interface PawcareLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function PawcareLogo({ inverted = false, compact = false }: PawcareLogoProps) {
  const iconBg = inverted ? '#FAF9F5' : '#253B32';
  const iconMark = inverted ? '#253B32' : '#FAF9F5';
  const accentPad = '#A5B69B';
  const textColor = inverted ? 'text-ivory' : 'text-forest';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 28 : 32}
        height={compact ? 28 : 32}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="18" fill={iconBg} />
        <ellipse cx="22.5" cy="24" rx="4.2" ry="5.6" transform="rotate(-18 22.5 24)" fill={iconMark} />
        <ellipse cx="32" cy="19.5" rx="4.1" ry="5.5" fill={iconMark} />
        <ellipse cx="41.5" cy="24" rx="4.2" ry="5.6" transform="rotate(18 41.5 24)" fill={iconMark} />
        <path
          d="M18.8 35.4C18.8 31.6 22.1 29 25.5 30.8C27.4 31.8 29.7 31 32 31C34.3 31 36.6 31.8 38.5 30.8C41.9 29 45.2 31.6 45.2 35.4C45.2 42.3 39.2 47 32 47C24.8 47 18.8 42.3 18.8 35.4Z"
          fill={accentPad}
        />
        <path
          d="M32 35.5C30.4 33.4 27 33.8 27 36.7C27 39.5 32 42.3 32 42.3C32 42.3 37 39.5 37 36.7C37 33.8 33.6 33.4 32 35.5Z"
          fill={iconMark}
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-[0.06em] whitespace-nowrap shrink-0 ${textColor}`}
      >
        {BRAND_CONFIG.name}
      </span>
    </span>
  );
}
