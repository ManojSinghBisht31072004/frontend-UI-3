import { SITE_CONFIG } from '../config';
import { SafeImage } from './SafeImage';

interface PngOriginMapProps {
  variant?: 'light' | 'dark';
}

export function PngOriginMap({ variant = 'light' }: PngOriginMapProps) {
  const isDark = variant === 'dark';

  return (
    <figure
      className={`overflow-hidden rounded-sm border ${
        isDark ? 'border-ivory/20 bg-ivory/[0.04]' : 'border-rule bg-cream'
      }`}
    >
      <div
        className={`flex items-center justify-between gap-4 border-b px-5 py-3 text-xs tracking-wide ${
          isDark ? 'border-ivory/15 text-ivory' : 'border-rule text-ink'
        }`}
      >
        <span className="font-medium">Origin Satellite Map</span>
        <span
          className={`font-mono tabular-nums ${
            isDark ? 'text-ivory/75' : 'text-ink-muted'
          }`}
        >
          {SITE_CONFIG.coordinates}
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1e323c]">
        <SafeImage
          src={SITE_CONFIG.images.pngOriginMap}
          alt="Top-down satellite relief map of Papua New Guinea highlighting Kainantu in the Eastern Highlands"
          className="h-full w-full object-cover object-center"
        />

        {/* Subtle editorial scrim for crisp label readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15"
        />

        {/* Kainantu marker positioned inland in Eastern Highlands west of Markham Valley */}
        <div className="pointer-events-none absolute left-[41%] top-[44%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-ivory/95 bg-forest-deep shadow-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-ivory" />
            <div className="absolute bottom-full left-1/2 mb-1 flex -translate-x-1/2 flex-col items-center">
              <div className="whitespace-nowrap rounded-sm border border-ivory/40 bg-[#14221b]/90 px-2.5 py-1 text-center shadow-sm backdrop-blur-[2px]">
                <span className="block text-[11px] font-semibold leading-tight tracking-wide text-ivory">
                  Kainantu
                </span>
                <span className="block text-[9px] leading-tight text-ivory/75">
                  Eastern Highlands
                </span>
              </div>
              <div className="h-3.5 w-[1px] bg-ivory/85" />
            </div>
          </div>
        </div>

        {/* Lae coastal corridor reference */}
        <div className="pointer-events-none absolute left-[47.5%] top-[45.5%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex items-center">
            <div className="h-2 w-2 rounded-full border border-ivory/85 bg-[#14221b]" />
            <span className="absolute left-3 whitespace-nowrap text-[10px] font-medium text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              Lae
            </span>
          </div>
        </div>

        {/* Port Moresby geographic reference */}
        <div className="pointer-events-none absolute left-[46.5%] top-[71.5%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex items-center">
            <div className="h-1.5 w-1.5 rounded-full bg-ivory/85" />
            <span className="absolute right-3 whitespace-nowrap text-[10px] font-medium text-ivory/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              Port Moresby
            </span>
          </div>
        </div>

        {/* Regional water label */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-4 text-[10px] font-medium tracking-[0.16em] text-ivory/70 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
        >
          PAPUA NEW GUINEA
        </span>
      </div>

      <figcaption
        className={`flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs leading-relaxed ${
          isDark ? 'text-ivory/70' : 'text-ink-soft'
        }`}
      >
        <span>Regional satellite relief view for editorial context.</span>
        <span>Kainantu · Eastern Highlands</span>
      </figcaption>
    </figure>
  );
}
