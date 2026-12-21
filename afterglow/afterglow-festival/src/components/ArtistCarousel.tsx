import { PointerEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { ArtistVisual } from '@/src/components/ArtistVisual';
import { useMyNight } from '@/src/hooks/useMyNight';
import { EnrichedPerformance } from '@/src/types/festival';
import { formatTime12Hour } from '@/src/utils/schedule';

interface ArtistCarouselProps {
  performances: EnrichedPerformance[];
}

export function ArtistCarousel({ performances }: ArtistCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const { isSaved, togglePerformance } = useMyNight();

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = Math.min(340, el.clientWidth * 0.82) + 16;
    el.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = Math.min(340, el.clientWidth * 0.82) + 16;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(performances.length - 1, index)));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    // Allow normal clicks on buttons/links inside cards
    if ((e.target as HTMLElement).closest('button, a')) return;
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = scrollRef.current;
    if (!el) return;
    const delta = e.clientX - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - delta;
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  const jumpTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = Math.min(340, el.clientWidth * 0.82) + 16;
    el.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveIndex(index);
  };

  return (
    <div className="relative">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F5F7]">
          Featured Artists
        </h2>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous artists"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#171A20] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next artists"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#171A20] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <Link
            to="/lineup"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#C8FF00] hover:text-[#D6FF3D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        className={`no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {performances.map((perf) => {
          const saved = isSaved(perf.id);
          return (
            <article
              key={perf.id}
              className="group relative flex w-[82vw] max-w-[330px] sm:w-[310px] lg:w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#171A20]"
            >
              <Link
                to={`/artists/${perf.artist.slug}`}
                className="relative block aspect-[3/4] w-full overflow-hidden"
              >
                <ArtistVisual
                  artist={perf.artist}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-xs font-medium text-[#C8FF00]">{perf.artist.genre}</p>
                  <h3 className="mt-1 font-display text-3xl font-extrabold leading-none text-[#F4F5F7]">
                    {perf.artist.name}
                  </h3>
                  <p className="mt-2 font-mono-tabular text-xs text-[#C7CCD6]">
                    {perf.day.label}
                    <span aria-hidden="true" className="mx-1.5 text-[#737A87]">
                      ·
                    </span>
                    {formatTime12Hour(perf.startTime)}
                    <span aria-hidden="true" className="mx-1.5 text-[#737A87]">
                      ·
                    </span>
                    {perf.stage.shortName}
                  </p>
                </div>
              </Link>

              <div className="border-t border-white/8 bg-[#14171D] p-3">
                <button
                  type="button"
                  onClick={() => togglePerformance(perf.id)}
                  className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors ${
                    saved
                      ? 'bg-[#C8FF00] text-[#0B0C0E] hover:bg-[#D6FF3D]'
                      : 'border border-white/14 bg-[#1B1F27] text-[#F4F5F7] hover:border-[#C8FF00] hover:text-[#C8FF00]'
                  }`}
                >
                  {saved ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved to My Night</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Add to My Night</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {performances.map((perf, idx) => (
          <button
            key={perf.id}
            type="button"
            onClick={() => jumpTo(idx)}
            aria-label={`Show ${perf.artist.name}`}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex ? 'w-7 bg-[#C8FF00]' : 'w-2 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
