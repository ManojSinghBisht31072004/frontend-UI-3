import { useState } from 'react';
import { Car } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#EEF5FF] via-[#F7FAFF] to-[#E3EEFF] p-6 text-center ${className}`}
      >
        <Car className="h-8 w-8 text-[#0B68F5]/70" strokeWidth={1.6} />
        <p className="font-display text-sm font-medium text-[#0B1528]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
