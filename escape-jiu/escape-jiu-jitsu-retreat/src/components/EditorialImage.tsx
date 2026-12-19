import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  objectPosition?: string;
  scaleClassName?: string;
  hoverZoom?: boolean;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectClassName = 'aspect-[4/3]',
  objectPosition = 'center center',
  scaleClassName = '',
  hoverZoom = true,
  priority = false,
  fallbackTitle = 'Escape Jiu Jitsu Retreat Co.',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE3D7] ${aspectClassName} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${scaleClassName} ${
            hoverZoom ? 'group-hover:scale-[1.04]' : ''
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAE3D7] via-[#F2EDE4] to-[#D8CFC0] p-6 text-center">
          <span className="font-display text-2xl tracking-[0.22em] text-[#1D1C19]/80">
            ESCAPE
          </span>
          <span className="mt-2 text-xs text-[#5B564D]">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
}
