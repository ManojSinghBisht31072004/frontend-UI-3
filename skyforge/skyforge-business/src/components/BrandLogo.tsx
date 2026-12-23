interface BrandLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({ tone = 'light', className = '' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#08142E]';
  const hexFill = tone === 'light' ? '#397BFA' : '#1D6FF2';
  const faceLight = tone === 'light' ? '#93C5FD' : '#60A5FA';
  const faceMid = tone === 'light' ? '#60A5FA' : '#3B82F6';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
          fill={hexFill}
        />
        <path
          d="M18 9L25.5 13.3L18 17.6L10.5 13.3L18 9Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <path
          d="M18 17.6L25.5 13.3V22L18 26.3V17.6Z"
          fill={faceLight}
          fillOpacity="0.88"
        />
        <path
          d="M18 17.6L10.5 13.3V22L18 26.3V17.6Z"
          fill={faceMid}
          fillOpacity="0.95"
        />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-[0.06em] leading-none ${textColor}`}
      >
        SKYFORGE
      </span>
    </span>
  );
}
