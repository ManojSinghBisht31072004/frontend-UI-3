import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/src/types/retreat';
import { EditorialImage } from '@/src/components/EditorialImage';

interface GalleryMosaicProps {
  items: GalleryItem[];
  compactStrip?: boolean;
}

export function GalleryMosaic({ items, compactStrip = false }: GalleryMosaicProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      {compactStrip ? (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1916]"
            >
              <EditorialImage
                src={item.image}
                alt={item.imageAlt}
                aspectClassName={idx === 0 ? 'aspect-[4/3] sm:aspect-[4/4.2]' : 'aspect-[4/4.2]'}
                objectPosition={item.imagePosition}
                scaleClassName={item.imageScale}
                fallbackTitle={item.title}
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group block text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1916]"
            >
              <div className="overflow-hidden rounded-xl">
                <EditorialImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[4/3]"
                  objectPosition={item.imagePosition}
                  scaleClassName={item.imageScale}
                  fallbackTitle={item.title}
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <p className="font-display text-[20px] font-medium leading-snug text-[#1A1916]">
                  {item.title}
                </p>
                <span className="shrink-0 whitespace-nowrap text-[12px] tracking-[0.04em] text-[#7A7366]">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Editorial Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/92 p-6 backdrop-blur-sm md:p-12"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-5"
          >
            <div className="flex items-center justify-between text-[#F5F1EA]">
              <div className="text-[12px] tracking-[0.14em] uppercase text-[#C9C1B4]">
                {activeItem.category} ·{' '}
                <span className="tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close gallery view"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-[#F5F1EA] transition-colors hover:bg-white hover:text-[#1D1C19]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-[#1D1C19]">
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                referrerPolicy="no-referrer"
                style={{ objectPosition: activeItem.imagePosition ?? 'center center' }}
                className={`max-h-[68vh] w-full object-contain ${activeItem.imageScale ?? ''}`}
              />
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-[28px] font-medium leading-tight text-[#F9F7F3]">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.6] text-[#C9C1B4]">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-[#F5F1EA] transition-colors hover:bg-white hover:text-[#1D1C19]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-[#F5F1EA] transition-colors hover:bg-white hover:text-[#1D1C19]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
