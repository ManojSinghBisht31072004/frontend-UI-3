import { useState } from 'react';
import { Artist, PosterPalette } from '@/src/types/festival';

const PALETTE_STYLES: Record<PosterPalette, { bg: string; accent: string; ring: string }> = {
  lime: {
    bg: 'from-[#222B12] via-[#131710] to-[#0B0C0E]',
    accent: '#C8FF00',
    ring: 'rgba(200,255,0,0.22)',
  },
  orange: {
    bg: 'from-[#341A10] via-[#1A1310] to-[#0B0C0E]',
    accent: '#FF6B2C',
    ring: 'rgba(255,107,44,0.24)',
  },
  purple: {
    bg: 'from-[#241336] via-[#15111D] to-[#0B0C0E]',
    accent: '#9D4EDD',
    ring: 'rgba(157,78,221,0.26)',
  },
  sky: {
    bg: 'from-[#102636] via-[#10161D] to-[#0B0C0E]',
    accent: '#38BDF8',
    ring: 'rgba(56,189,248,0.22)',
  },
};

interface ArtistVisualProps {
  artist: Artist;
  className?: string;
  size?: 'thumb' | 'card' | 'hero';
}

export function ArtistVisual({ artist, className = '', size = 'card' }: ArtistVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const style = PALETTE_STYLES[artist.posterPalette];

  if (artist.image && !imgFailed) {
    return (
      <img
        src={artist.image}
        alt={artist.imageAlt || artist.name}
        loading={size === 'hero' ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover object-top ${className}`}
      />
    );
  }

  // Bespoke festival poster graphic for secondary timetable acts or image fallback
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.bg} flex items-center justify-center ${className}`}
      role="img"
      aria-label={artist.name}
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full opacity-80"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="100" cy="100" r="78" fill="none" stroke={style.ring} strokeWidth="1" />
        <circle cx="100" cy="100" r="56" fill="none" stroke={style.ring} strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="34" fill="none" stroke={style.accent} strokeOpacity="0.28" strokeWidth="1.5" />
        <line x1="0" y1="100" x2="200" y2="100" stroke={style.ring} strokeWidth="1" />
        <line x1="100" y1="0" x2="100" y2="200" stroke={style.ring} strokeWidth="1" />
      </svg>

      {size === 'thumb' ? (
        <span
          className="relative font-display font-extrabold text-lg tracking-wider"
          style={{ color: style.accent }}
        >
          {artist.posterInitials}
        </span>
      ) : (
        <div className="relative flex flex-col items-center text-center px-4">
          <span
            className={`font-display font-extrabold leading-none tracking-tight ${
              size === 'hero' ? 'text-7xl sm:text-8xl' : 'text-5xl sm:text-6xl'
            }`}
            style={{ color: style.accent }}
          >
            {artist.posterInitials}
          </span>
          <span className="mt-2 text-xs font-medium tracking-wider text-[#C7CCD6]">
            {artist.genre}
          </span>
        </div>
      )}
    </div>
  );
}
