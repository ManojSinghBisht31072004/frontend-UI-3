import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_DATA } from '@/data/gallery';
import type { GalleryItem } from '@/types';
import { SmartImage } from '@/components/SmartImage';

type GalleryFilter = 'All' | GalleryItem['category'];
const FILTERS: GalleryFilter[] = ['All', 'Exterior', 'Interior', 'Ceramic & Paint'];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">OUR WORK GALLERY</p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1528] sm:text-4xl">
              A Gallery of Perfection
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery by service category"
            className="flex flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-[#F7FAFF] p-1"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? 'bg-[#0B68F5] text-white' : 'text-[#475569] hover:text-[#0B68F5]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0B68F5]/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF5FF]">
                <SmartImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0B1528] opacity-0 shadow-sm transition-opacity group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="p-4">
                <p className="text-xs font-medium text-[#52627A]">
                  <span className="font-semibold text-[#0B68F5]">{item.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.vehicle}</span>
                </p>
                <h3 className="mt-1 font-display text-base font-bold text-[#0B1528]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">{item.servicePerformed}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1528]/75 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1528] shadow-md hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#EEF5FF]">
              <SmartImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#0B68F5]">
                  {selectedItem.category} · {selectedItem.vehicle}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0B1528]">
                  {selectedItem.title}
                </h3>
              </div>
              <p className="text-sm text-[#475569]">{selectedItem.servicePerformed}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
