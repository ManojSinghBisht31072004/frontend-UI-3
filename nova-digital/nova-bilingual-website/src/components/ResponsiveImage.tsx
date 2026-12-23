import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Renders local public/images assets with a clean fallback frame so a missing
 * asset never renders an empty broken image box.
 */
export function ResponsiveImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  loading = 'lazy',
}: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#EEF2F7] text-[#64748B] ${containerClassName}`}
      >
        <ImageIcon className="h-7 w-7 opacity-60" aria-hidden="true" />
        <span className="max-w-xs px-4 text-center text-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EEF2F7] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
