import { APP_CONFIG } from '@/config';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  textClassName?: string;
}

export function BrandLogo({
  variant = 'dark',
  className = '',
  textClassName = '',
}: BrandLogoProps) {
  const markSrc = variant === 'light' ? APP_CONFIG.brandMarkLight : APP_CONFIG.brandMarkDark;
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1F3A]';

  return (
    <span
      dir="ltr"
      className={`bidi-isolate inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src={markSrc}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0"
        aria-hidden="true"
      />
      <span
        className={`text-[15px] font-bold tracking-[0.06em] transition-all duration-150 ${textColor} ${textClassName}`}
        style={{ fontFamily: 'var(--font-latin)' }}
      >
        {APP_CONFIG.brandName}
      </span>
    </span>
  );
}
