interface LogoProps {
  variant?: 'default' | 'light';
  className?: string;
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  const strokeColor = variant === 'light' ? '#FAF7F0' : '#143B29';
  const textColor = variant === 'light' ? 'text-ivory-50' : 'text-forest-800';
  const subTextColor = variant === 'light' ? 'text-ivory-200' : 'text-sage-600';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 21.5L22 8L38 21.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 19V35C11 36.6569 12.3431 38 14 38H30C31.6569 38 33 36.6569 33 35V19"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 32C22 32 16 28 16 23.6C16 21.4 17.7 19.8 19.7 19.8C20.9 19.8 21.6 20.5 22 21.3C22.4 20.5 23.1 19.8 24.3 19.8C26.3 19.8 28 21.4 28 23.6C28 28 22 32 22 32Z"
          fill="#D4A94E"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-xl font-semibold tracking-tight ${textColor}`}>
          GraceWell
        </span>
        <span className={`text-[11px] font-medium tracking-[0.06em] ${subTextColor}`}>
          Home Care
        </span>
      </span>
    </span>
  );
}
