import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Expand, X } from 'lucide-react';
import { GALLERY_DATA } from '@/data/gallery';
import type { GalleryItem } from '@/types';
import { SmartImage } from '@/components/SmartImage';

type GalleryFilter = 'All' | GalleryItem['category'];
const FILTERS: GalleryFilter[] = ['All', 'Exterior', 'Interior', 'Ceramic & Paint'];

const WHY_POINTS = [
  'Mobile Convenience',
  'Expert Technicians',
  'Attention to Detail',
  'Premium Products',
  'Flexible Scheduling',
];

export function WhyChooseAndGallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered =
    activeFilter === 'All'
      ? GALLERY_DATA.slice(0, 4)
      : GALLERY_DATA.filter((item) => item.category === activeFilter).slice(0, 4);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Why Choose Us + Dynamic Wheel Splash Photo */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#F4F8FF] via-white to-[#EAF2FF] shadow-[0_16px_42px_-18px_rgba(15,23,42,0.1)] lg:col-span-6">
            <div className="grid h-full sm:grid-cols-12">
              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
                    WHY CHOOSE US?
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#0B1528] sm:text-3xl">
                    More Than a Detail, A Premium Experience.
                  </h2>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#52627A] sm:text-sm">
                    Convenient, self-contained, and passionate about preserving every vehicle
                    finish.
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {WHY_POINTS.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 fill-[#0B68F5] text-white" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <Link
                    to="/about"
                    className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0B68F5] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(11,104,245,0.55)] transition-colors hover:bg-[#0854CC]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[220px] sm:col-span-5">
                <SmartImage
                  src="/images/bmw-wheel-maintenance.jpg"
                  alt="Spotless BMW M forged alloy wheel and red M brake caliper rinsed with sparkling water"
                  fallbackTitle="Precision BMW Wheel Care"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F8FF] via-transparent to-transparent sm:w-16"
                />
              </div>
            </div>
          </div>

          {/* Right: Our Work Gallery */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F8FBFF] p-7 shadow-[0_16px_42px_-18px_rgba(15,23,42,0.08)] sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#0B68F5]">
                    OUR WORK GALLERY
                  </span>
                  <span aria-hidden="true" className="h-[2px] w-8 rounded-full bg-[#0B68F5]/35" />
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B1528] sm:text-3xl">
                  A Gallery of Perfection
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter gallery preview"
                className="flex flex-wrap items-center gap-1"
              >
                {FILTERS.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveFilter(filter)}
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#0B68F5] text-white'
                          : 'bg-white text-[#475569] ring-1 ring-slate-200 hover:text-[#0B68F5]'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B68F5]/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1528]/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#0B1528] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                  <div className="absolute inset-x-2.5 bottom-2.5">
                    <p className="truncate font-display text-xs font-semibold text-white">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-[#52627A]">
              <span>Click any finish to inspect full resolution.</span>
              <Link
                to="/about#gallery"
                className="font-semibold text-[#0B68F5] transition-colors hover:text-[#0854CC]"
              >
                Full gallery →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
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
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1528] shadow-md transition-colors hover:bg-white"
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
