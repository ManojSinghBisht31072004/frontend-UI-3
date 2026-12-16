interface BrandLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

export function BrandLogo({ className = '', tone = 'dark' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-[#101B38]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="7" fill="#1557E8" />
        <path
          d="M16 7.5L23.2 11.7V15.1L16 10.9L11.7 13.4L20.3 18.4C22.2 19.5 23.2 20.7 23.2 22.5V21.8L16 26L8.8 21.8V18.4L16 22.6L20.3 20.1L11.7 15.1C9.8 14 8.8 12.8 8.8 11V11.7L16 7.5Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={`font-display text-[18px] font-bold tracking-[-0.025em] leading-none ${textColor}`}
      >
        Soleek Lab
      </span>
    </span>
  );
}
