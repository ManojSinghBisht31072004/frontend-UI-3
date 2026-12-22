import { useState } from 'react';
import { PawPrint } from 'lucide-react';

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  trimCornerMark?: boolean;
}

export function ImageFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 35%',
  trimCornerMark = false,
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-sage-soft text-forest/70 ${className}`}
        role="img"
        aria-label={alt}
      >
        <PawPrint className="h-8 w-8 stroke-[1.5]" />
        <span className="mt-2 px-4 text-center text-xs font-medium text-muted">
          {alt}
        </span>
      </div>
    );
  }

  const needsCornerTrim = trimCornerMark || /\.png$/i.test(src);
  const scaleClass = needsCornerTrim ? 'scale-[1.12] origin-[32%_24%]' : '';

  return (
    <div className={`overflow-hidden bg-sage-soft ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-out ${scaleClass} ${imgClassName}`}
      />
    </div>
  );
}
