import { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { ProductCard } from '@/src/components/ProductCard';
import { useStore } from '@/src/context/StoreContext';
import { LOOKBOOK_PLATES } from '@/src/data/lookbook';
import { formatPrice } from '@/src/utils/format';

const CATEGORY_CARDS = [
  {
    title: 'Handbags',
    subtitle: 'Tuscan Calfskin',
    image: '/images/atelier-tote-espresso.png',
    to: '/category/handbags',
  },
  {
    title: 'Ready-to-Wear',
    subtitle: 'Double-Faced Wool',
    image: '/images/cashmere-coat-sand.png',
    to: '/category/ready-to-wear',
  },
  {
    title: 'Footwear',
    subtitle: 'Hand-Lasted Calf',
    image: '/images/studio-loafer-espresso.jpg',
    to: '/category/footwear',
  },
  {
    title: 'Accessories',
    subtitle: 'Bridle & Brass',
    image: '/images/small-leather-goods.jpg',
    to: '/category/small-leather-goods',
  },
];

export function HomePage() {
  const { products, isWishlisted, toggleWishlist } = useStore();
  const [slideIndex, setSlideIndex] = useState(0);

  const currentPlate = LOOKBOOK_PLATES[slideIndex];
  const featuredTote = products.find((p) => p.id === 'atelier-tote-calfskin');
  const cashmereCoat = products.find((p) => p.id === 'tailored-cashmere-coat');
  const brassBelt = products.find((p) => p.id === 'sculpted-brass-buckle-belt');
  const studioLoafer = products.find((p) => p.id === 'studio-loafer-espresso');

  const curatedItems = [
    'signature-tote-cognac',
    'cashmere-knit-scarf-ivory',
    'folded-calfskin-cardholder',
  ]
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % LOOKBOOK_PLATES.length);
  };

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + LOOKBOOK_PLATES.length) % LOOKBOOK_PLATES.length);
  };

  return (
    <div>
      {/* Hero Section: Full-Bleed Editorial on Mobile / Split 7-5 on Desktop */}
      <section className="border-b border-[#E8E1D7]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="relative lg:col-span-7 h-[490px] sm:h-[580px] lg:h-[680px] bg-[#EAE4DA] overflow-hidden">
            <EditorialImage
              src={currentPlate.image}
              alt={currentPlate.title}
              className="w-full h-full object-cover object-center"
              containerClassName="w-full h-full"
            />
            <div
              className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#202020]/75 via-[#202020]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="lg:hidden absolute inset-x-0 bottom-0 p-5 sm:p-8 text-[#F7F5F0]">
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8E1D7]">
                Fall / Winter 2026
              </p>
              <h1 className="mt-1.5 font-serif text-[34px] sm:text-4xl leading-[1.06] [text-wrap:balance] max-w-[260px] sm:max-w-md">
                {currentPlate.title}
              </h1>
              <div className="mt-4 flex items-center justify-between gap-4">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 border border-[#F7F5F0]/75 bg-[#202020]/30 backdrop-blur-xs text-[#F7F5F0] px-4 py-2.5 text-[11px] tracking-[0.12em] uppercase"
                >
                  Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next editorial slide"
                  className="text-[11px] tracking-[0.18em] text-[#E8E1D7] tabular-nums py-2 px-1 cursor-pointer"
                >
                  0{slideIndex + 1} — 0{LOOKBOOK_PLATES.length}
                </button>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-12 xl:p-16 bg-[#F7F5F0]">
            <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#88847F]">
              <span>Autumn / Winter 2026</span>
              <span>{currentPlate.location}</span>
            </div>

            <div className="space-y-6 my-auto py-12">
              <h1 className="font-serif text-5xl xl:text-[56px] leading-[1.06] text-[#202020] [text-wrap:balance]">
                {currentPlate.title}
              </h1>
              <p className="text-[15px] leading-relaxed text-[#88847F] max-w-md">
                An unspoken dialogue between natural grain leather and timeless architecture.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <Link to="/collections">
                  <Button>
                    Explore the Collection <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
                <Link
                  to="/editorial"
                  className="text-xs tracking-[0.14em] uppercase text-[#202020] border-b border-[#202020] pb-1 hover:text-[#88847F] hover:border-[#88847F] transition-colors"
                >
                  View Lookbook
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-[#E8E1D7]">
              <span className="text-xs tracking-[0.2em] text-[#202020] tabular-nums">
                0{slideIndex + 1} — 0{LOOKBOOK_PLATES.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous campaign slide"
                  className="w-10 h-10 border border-[#E8E1D7] flex items-center justify-center text-[#202020] hover:border-[#202020] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next campaign slide"
                  className="w-10 h-10 border border-[#E8E1D7] flex items-center justify-center text-[#202020] hover:border-[#202020] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Statement Banner */}
      <section className="border-b border-[#E8E1D7] bg-[#F7F5F0]">
        <div className="max-w-2xl mx-auto px-5 py-9 sm:py-12 lg:py-16 text-center space-y-2.5">
          <p className="font-serif text-sm sm:text-base tracking-[0.2em] uppercase text-[#202020]">
            CAEVULA · Florence &amp; Milan
          </p>
          <p className="text-xs sm:text-sm leading-relaxed text-[#88847F]">
            Honoring raw noble materials, master leathercraft, and timeless silhouettes. Made in limited runs by Tuscan artisans.
          </p>
        </div>
      </section>

      {/* New Arrivals Asymmetric Grid (Optimized for 393px Mobile & 1440px Desktop) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-20">
        <div className="flex items-center justify-between pb-5 lg:pb-8">
          <h2 className="font-serif text-lg sm:text-2xl lg:text-3xl tracking-[0.06em] uppercase text-[#202020]">
            New Arrivals
          </h2>
          <Link
            to="/new-arrivals"
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.08em] text-[#202020] hover:text-[#88847F]"
          >
            See All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-3 sm:gap-5 lg:gap-8 items-start">
          {/* Left Featured Tall Tote Card */}
          {featuredTote && (
            <article className="col-span-6 bg-[#FFFFFF] border border-[#E8E1D7]/80 p-2 sm:p-4 flex flex-col">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] bg-[#EFECE5] overflow-hidden group">
                <Link to={`/product/${featuredTote.slug}`} className="block w-full h-full">
                  <EditorialImage
                    src={featuredTote.image}
                    alt={featuredTote.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    containerClassName="w-full h-full"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleWishlist(featuredTote.id)}
                  aria-label="Toggle wishlist"
                  className="absolute top-2 right-2 w-8 h-8 sm:w-9 sm:h-9 bg-[#F7F5F0]/85 flex items-center justify-center text-[#202020] cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isWishlisted(featuredTote.id) ? 'fill-[#202020]' : ''}`}
                    strokeWidth={1.5}
                  />
                </button>
              </div>
              <div className="pt-2.5 sm:pt-4 space-y-0.5 sm:space-y-1">
                <Link
                  to={`/product/${featuredTote.slug}`}
                  className="block font-serif text-sm sm:text-xl lg:text-2xl leading-tight text-[#202020] hover:text-[#88847F]"
                >
                  {featuredTote.name}
                </Link>
                <p className="text-[10px] sm:text-xs text-[#88847F] line-clamp-1">
                  {featuredTote.subtitle}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#202020] tabular-nums pt-0.5">
                  {formatPrice(featuredTote.price)}
                </p>
              </div>
            </article>
          )}

          {/* Right Compact Trio */}
          <div className="col-span-6 grid grid-cols-2 gap-2.5 sm:gap-5 lg:gap-6">
            {[cashmereCoat, brassBelt, studioLoafer]
              .filter((p): p is NonNullable<typeof p> => Boolean(p))
              .map((product, index) => (
                <article
                  key={product.id}
                  className={`flex flex-col ${index === 2 ? 'col-span-1 sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <div className="relative aspect-[4/5] bg-[#EFECE5] overflow-hidden group">
                    <Link to={`/product/${product.slug}`} className="block w-full h-full">
                      <EditorialImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        containerClassName="w-full h-full"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Save ${product.name}`}
                      className="hidden sm:flex absolute top-2.5 right-2.5 w-8 h-8 bg-[#F7F5F0]/85 items-center justify-center text-[#202020] cursor-pointer"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? 'fill-[#202020]' : ''}`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </div>
                  <div className="pt-1.5 sm:pt-3 space-y-0.5">
                    <Link
                      to={`/product/${product.slug}`}
                      className="block font-serif text-xs sm:text-base lg:text-lg leading-snug text-[#202020] hover:text-[#88847F] line-clamp-2"
                    >
                      {product.name}
                    </Link>
                    <p className="text-[11px] sm:text-sm text-[#88847F] tabular-nums">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* The Atelier · Hand-Stitched Integrity (Side-by-Side 50/50 on Mobile & Desktop) */}
      <section className="border-y border-[#E8E1D7] bg-[#EFECE5]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 items-stretch">
          <div className="min-h-[210px] sm:min-h-[360px] lg:min-h-[520px] bg-[#E5DFD3] overflow-hidden">
            <EditorialImage
              src="/images/atelier-craftsmanship.png"
              alt="Florence artisan hand-stitching vegetable-tanned leather"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>

          <div className="p-4 sm:p-10 lg:p-16 xl:p-20 flex flex-col justify-center space-y-2.5 sm:space-y-5">
            <p className="text-[9px] sm:text-[11px] tracking-[0.16em] uppercase text-[#A99B8A]">
              The Atelier · Florence
            </p>
            <h2 className="font-serif text-base sm:text-3xl lg:text-4xl leading-snug text-[#202020] [text-wrap:balance]">
              THE ATELIER · HAND-STITCHED INTEGRITY
            </h2>
            <p className="text-[11px] sm:text-sm leading-relaxed text-[#88847F] max-w-md">
              Crafted with vegetable-tanned full-grain leather, natural dyes, and heritage two-needle technique.
            </p>
            <div className="pt-1">
              <Link
                to="/brand-story"
                className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs tracking-[0.1em] uppercase text-[#202020] border-b border-[#202020] pb-0.5 hover:text-[#88847F]"
              >
                Read Brand Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Architectural Series Editorial Feature */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-20">
        <div className="grid grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center">
          <div className="col-span-6 aspect-[4/4] sm:aspect-[4/3] bg-[#EAE4DA] overflow-hidden rounded-sm">
            <EditorialImage
              src="/images/editorial-architectural-series.jpg"
              alt="The Architectural Series lifestyle editorial"
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="col-span-6 space-y-2.5 sm:space-y-5 pl-1 sm:pl-4">
            <p className="text-[9px] sm:text-[11px] tracking-[0.18em] uppercase text-[#A99B8A]">
              Collection Feature
            </p>
            <h2 className="font-serif text-lg sm:text-3xl lg:text-4xl leading-tight text-[#202020]">
              THE ARCHITECTURAL SERIES
            </h2>
            <p className="text-[11px] sm:text-sm text-[#88847F] leading-relaxed max-w-md">
              Sculptural accessories and combed cashmere knitwear for everyday ease.
            </p>
            <div className="pt-1">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center border border-[#202020]/60 px-3.5 sm:px-6 py-2 sm:py-2.5 text-[10px] sm:text-xs tracking-[0.12em] uppercase text-[#202020] hover:bg-[#202020] hover:text-[#F7F5F0] transition-colors"
              >
                View Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category: Horizontal Scroll Strip on Mobile, 4-Column Grid on Desktop */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-12">
        <div className="flex items-end justify-between pb-5">
          <h2 className="font-serif text-lg sm:text-2xl lg:text-3xl text-[#202020]">
            Shop by Category
          </h2>
          <Link
            to="/category/all"
            className="text-[11px] sm:text-xs tracking-[0.1em] uppercase text-[#88847F] hover:text-[#202020]"
          >
            All Categories
          </Link>
        </div>

        <div className="flex lg:grid lg:grid-cols-4 gap-3 sm:gap-5 overflow-x-auto no-scrollbar snap-x">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.to}
              to={cat.to}
              className="group relative w-[40%] sm:w-[30%] lg:w-auto shrink-0 snap-start aspect-[4/5] bg-[#EFECE5] overflow-hidden rounded-sm"
            >
              <EditorialImage
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                containerClassName="w-full h-full"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#202020]/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 text-[#F7F5F0]">
                <h3 className="font-serif text-sm sm:text-xl leading-tight">{cat.title}</h3>
                <p className="hidden sm:block text-[11px] text-[#E8E1D7] mt-0.5">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated For You */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-20">
        <div className="grid grid-cols-12 gap-4 lg:gap-10 items-start">
          <div className="col-span-4 lg:col-span-3 space-y-1.5 pt-2">
            <h2 className="font-serif text-base sm:text-2xl lg:text-3xl leading-tight text-[#202020]">
              Curated For You
            </h2>
            <p className="text-[11px] sm:text-xs text-[#88847F]">Selected Pieces</p>
            <Link
              to="/editorial"
              className="hidden lg:inline-block pt-4 text-xs tracking-[0.12em] uppercase text-[#202020] border-b border-[#202020] pb-0.5"
            >
              View Lookbook
            </Link>
          </div>

          <div className="col-span-8 lg:col-span-9 flex lg:grid lg:grid-cols-3 gap-3 sm:gap-6 overflow-x-auto no-scrollbar snap-x">
            {curatedItems.map((item) => (
              <div key={item.id} className="w-[54%] sm:w-[44%] lg:w-auto shrink-0 snap-start">
                <ProductCard product={item} aspectClass="aspect-square sm:aspect-[4/5]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
