import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface PropertyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function PropertyImage({ src, alt, className = 'h-48 w-full object-cover' }: PropertyImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0F172A] text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 text-[#F5B731]" />
        <span className="mt-2 text-xs text-slate-400">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
