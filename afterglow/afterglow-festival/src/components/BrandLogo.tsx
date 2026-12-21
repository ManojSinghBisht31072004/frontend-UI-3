interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 26 : 28}
        height={compact ? 26 : 28}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M32 6L56 54H43.5L32 29.5L20.5 54H8L32 6Z" fill="#C8FF00" />
        <path d="M24 41H40L43.5 48H20.5L24 41Z" fill="#C8FF00" />
      </svg>
      <span className="font-display text-2xl font-extrabold tracking-wide text-[#F4F5F7] leading-none">
        AFTERGLOW
      </span>
    </span>
  );
}
