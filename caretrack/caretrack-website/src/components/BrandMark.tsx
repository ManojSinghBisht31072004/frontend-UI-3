interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 6c-2.8 0-5 2.2-5 5v4h-4c-2.8 0-5 2.2-5 5s2.2 5 5 5h4v4c0 2.8 2.2 5 5 5s5-2.2 5-5v-4h4c2.8 0 5-2.2 5-5s-2.2-5-5-5h-4v-4c0-2.8-2.2-5-5-5Z"
        stroke={inverted ? '#E6F2EC' : '#10322B'}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 20h4l2-4.2 2.8 8.4 1.9-4.2h4.3"
        stroke={inverted ? '#5ED0A8' : '#1F7A63'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
