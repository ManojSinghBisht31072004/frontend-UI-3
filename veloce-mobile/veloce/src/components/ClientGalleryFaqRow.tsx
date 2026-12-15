import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { FAQ_DATA } from '@/data/faq';
import { GALLERY_DATA } from '@/data/gallery';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import type { GalleryItem } from '@/types';
import { SmartImage } from '@/components/SmartImage';

export function ClientGalleryFaqRow() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const activeReview = TESTIMONIALS_DATA[reviewIdx] ?? TESTIMONIALS_DATA[0];
  const previewGallery = GALLERY_DATA.slice(0, 4);
  const quickFaqs = FAQ_DATA.slice(0, 3);

  const prevReview = () =>
    setReviewIdx((i) => (i - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  const nextReview = () => setReviewIdx((i) => (i + 1) % TESTIMONIALS_DATA.length);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
          {/* COLUMN 1: WHAT OUR CLIENTS SAY (4 cols) */}
          <div id="testimonials" className="lg:col-span-4 lg:pr-8">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rotate-45 rounded-[2px] bg-[#0B68F5]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">
                WHAT OUR CLIENTS SAY
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1528]">
              Trusted. Recommended. Loved.
            </h2>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevReview}
                aria-label="Previous client review template"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#475569] shadow-2xs transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex-1 rounded-2xl border border-slate-200/80 bg-[#FAFCFF] p-5 shadow-[0_14px_32px_-16px_rgba(15,23,42,0.12)]">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1279FF] to-[#085AE3] font-display text-sm font-bold text-white shadow-sm">
                    {String(reviewIdx + 1).padStart(2, '0')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-[#0B68F5]">
                      Editable Review Template
                    </p>
                    <blockquote className="mt-1.5 text-xs font-medium italic leading-relaxed text-[#1E293B]">
                      “{activeReview.quote}”
                    </blockquote>
                    <p className="mt-2.5 font-display text-xs font-bold text-[#0B1528]">
                      — {activeReview.clientName}
                    </p>
                    <div
                      className="mt-1 flex items-center gap-0.5 text-[#F59E0B]"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#F59E0B]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={nextReview}
                aria-label="Next client review template"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#475569] shadow-2xs transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View client review template ${idx + 1}`}
                  onClick={() => setReviewIdx(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === reviewIdx ? 'w-5 bg-[#0B68F5]' : 'w-2 bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* COLUMN 2: OUR WORK GALLERY (4 cols) */}
          <div id="gallery" className="lg:col-span-4 lg:px-8">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rotate-45 rounded-[2px] bg-[#0B68F5]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">
                OUR WORK GALLERY
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1528]">
              A Gallery of Perfection
            </h2>

            <div className="mt-5 grid grid-cols-4 gap-2">
              {previewGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-slate-200/80 bg-[#EEF5FF] shadow-2xs transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-[#0B1528]/35 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4 text-white" />
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 text-center">
              <Link
                to="/about#gallery"
                className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 text-xs font-bold text-[#0B1528] shadow-[0_8px_20px_-10px_rgba(15,23,42,0.18)] transition-colors hover:border-[#0B68F5] hover:text-[#0B68F5]"
              >
                <span>View Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* COLUMN 3: FAQ QUICK ANSWERS (4 cols) */}
          <div id="faq" className="lg:col-span-4 lg:pl-8">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 rotate-45 rounded-[2px] bg-[#0B68F5]" />
              <span className="text-[11px] font-bold tracking-[0.14em] text-[#0B68F5]">FAQ</span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#0B1528]">
              Quick Answers
            </h2>

            <div className="mt-5 space-y-2.5">
              {quickFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_8px_22px_-14px_rgba(15,23,42,0.12)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`quick-faq-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-bold text-[#0B1528] transition-colors hover:text-[#0B68F5] sm:text-[13px]"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#0B68F5]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#0B68F5]" />
                      )}
                    </button>
                    {isOpen && (
                      <div
                        id={`quick-faq-${item.id}`}
                        className="border-t border-slate-100 px-4 py-3 text-xs leading-relaxed text-[#475569]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1528]/75 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0B1528] shadow-md hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#EEF5FF]">
              <SmartImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                fallbackTitle={lightboxItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#0B68F5]">
                  {lightboxItem.category} · {lightboxItem.vehicle}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0B1528]">
                  {lightboxItem.title}
                </h3>
              </div>
              <p className="text-sm text-[#475569]">{lightboxItem.servicePerformed}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
