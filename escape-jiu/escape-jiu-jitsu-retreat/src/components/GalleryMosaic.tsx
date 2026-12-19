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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items[0] && (
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="group overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] sm:col-span-2 lg:col-span-4"
            >
              <EditorialImage
                src={items[0].image}
                alt={items[0].imageAlt}
                aspectClassName="aspect-[16/11] lg:h-[260px] lg:aspect-auto"
                objectPosition={items[0].imagePosition}
                scaleClassName={items[0].imageScale}
                fallbackTitle={items[0].title}
              />
            </button>
          )}
          {items[1] && (
            <button
              type="button"
              onClick={() => setSelectedIndex(1)}
              className="group overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] lg:col-span-2"
            >
              <EditorialImage
                src={items[1].image}
                alt={items[1].imageAlt}
                aspectClassName="aspect-[4/3] lg:h-[260px] lg:aspect-auto"
                objectPosition={items[1].imagePosition}
                scaleClassName={items[1].imageScale}
                fallbackTitle={items[1].title}
              />
            </button>
          )}
          {items[2] && (
            <button
              type="button"
              onClick={() => setSelectedIndex(2)}
              className="group overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] lg:col-span-3"
            >
              <EditorialImage
                src={items[2].image}
                alt={items[2].imageAlt}
                aspectClassName="aspect-[4/3] lg:h-[260px] lg:aspect-auto"
                objectPosition={items[2].imagePosition}
                scaleClassName={items[2].imageScale}
                fallbackTitle={items[2].title}
              />
            </button>
          )}
          {items[3] && (
            <button
              type="button"
              onClick={() => setSelectedIndex(3)}
              className="group overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] sm:col-span-2 lg:col-span-3"
            >
              <EditorialImage
                src={items[3].image}
                alt={items[3].imageAlt}
                aspectClassName="aspect-[4/3] lg:h-[260px] lg:aspect-auto"
                objectPosition={items[3].imagePosition}
                scaleClassName={items[3].imageScale}
                fallbackTitle={items[3].title}
              />
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {items.map((item, idx) => {
            const isWide = item.span === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group block text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1D1C19] ${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              >
                <div className="overflow-hidden rounded-xl">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName={
                      isWide
                        ? 'aspect-[16/10]'
                        : 'aspect-[4/3] md:aspect-auto md:h-full md:min-h-[340px]'
                    }
                    objectPosition={item.imagePosition}
                    scaleClassName={item.imageScale}
                    fallbackTitle={item.title}
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-4">
                  <p className="font-display text-[20px] font-medium leading-snug text-[#1D1C19]">
                    {item.title}
                  </p>
                  <span className="shrink-0 whitespace-nowrap text-[12px] tracking-[0.04em] text-[#7A7368]">
                    {item.category}
                  </span>
                </div>
              </button>
            );
          })}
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
            className="relative flex w-full max-w-5xl flex-col gap-5"
          >
            <div className="flex items-center justify-between text-[#F5F1EA]">
              <div className="text-[12px] tracking-[0.14em] uppercase text-[#C9C1B4]">
                {activeItem.category} ·{' '}
                <span className="tabular-nums">
                  0{selectedIndex + 1} / 0{items.length}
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
                className={`max-h-[70vh] w-full object-cover ${activeItem.imageScale ?? ''}`}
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
