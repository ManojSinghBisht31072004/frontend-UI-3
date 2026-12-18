import { useEffect, useState } from 'react';
import { ChevronDown, Heart, Minus, Plus, Ruler } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { ProductCard } from '@/src/components/ProductCard';
import { useStore } from '@/src/context/StoreContext';
import { formatPrice } from '@/src/utils/format';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart, isWishlisted, toggleWishlist } = useStore();

  const product = products.find((p) => p.slug === slug) || products[0];
  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'craft' | 'care' | 'delivery'>('craft');

  useEffect(() => {
    setActiveImage(product.gallery[0] || product.image);
    setSelectedColor(product.colors[0].name);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [product]);

  const recommended = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const saved = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product.id, selectedColor, selectedSize, quantity);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-14 pb-28 lg:pb-20">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#88847F]">
        <Link to="/" className="hover:text-[#202020]">
          Home
        </Link>
        <span>/</span>
        <Link to={`/category/${product.category}`} className="hover:text-[#202020]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[#202020] truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] bg-[#EFECE5] overflow-hidden">
            <EditorialImage
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
              containerClassName="w-full h-full"
            />
          </div>

          {product.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square bg-[#EFECE5] overflow-hidden border transition-colors cursor-pointer ${
                    activeImage === img ? 'border-[#202020]' : 'border-transparent hover:border-[#A99B8A]'
                  }`}
                >
                  <EditorialImage
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7">
          <div className="space-y-2 pb-6 border-b border-[#E8E1D7]">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#A99B8A]">
              {product.categoryLabel} ·{' '}
              {product.availability === 'limited-edition' ? 'Numbered Edition' : 'In Stock'}
            </p>
            <h1 className="font-serif text-3xl lg:text-4xl leading-[1.12] text-[#202020]">
              {product.name}
            </h1>
            <p className="text-xs text-[#88847F]">{product.subtitle}</p>
            <p className="pt-2 text-xl font-medium text-[#202020] tabular-nums">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#202020]/90">{product.description}</p>

          {/* Color Swatches */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.12em] text-[#88847F]">Shade</span>
              <span className="text-[#202020]">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColor(color.name)}
                  aria-label={`Select color ${color.name}`}
                  className={`w-8 h-8 border p-0.5 cursor-pointer transition-transform ${
                    selectedColor === color.name
                      ? 'border-[#202020] scale-105'
                      : 'border-[#E8E1D7] hover:border-[#88847F]'
                  }`}
                >
                  <span
                    className="block w-full h-full"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.12em] text-[#88847F]">Size</span>
              <Link
                to="/size-guide"
                className="inline-flex items-center gap-1.5 text-[#202020] border-b border-[#202020] pb-0.5 hover:text-[#88847F]"
              >
                <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                Size Guide
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[64px] px-4 py-2.5 text-xs tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                    selectedSize === size
                      ? 'bg-[#202020] text-[#F7F5F0] border-[#202020]'
                      : 'bg-[#FFFFFF] text-[#202020] border-[#E8E1D7] hover:border-[#202020]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Primary Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E8E1D7] bg-[#FFFFFF] h-[44px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center text-[#202020] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-xs tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center text-[#202020] hover:bg-[#F7F5F0] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <Button fullWidth onClick={handleAdd}>
                Add to Bag · {formatPrice(product.price * quantity)}
              </Button>
            </div>

            <Button
              variant="ghost"
              fullWidth
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-[#202020]' : ''}`} strokeWidth={1.5} />
              {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </Button>
          </div>

          {/* Accordions */}
          <div className="border-t border-[#E8E1D7] divide-y divide-[#E8E1D7]">
            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'craft' ? 'care' : 'craft')}
                className="w-full py-4 flex items-center justify-between text-xs tracking-[0.12em] uppercase text-[#202020] cursor-pointer"
              >
                <span>Craftsmanship &amp; Specifications</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'craft' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'craft' && (
                <ul className="pb-4 space-y-1.5 text-xs text-[#88847F] leading-relaxed">
                  {product.craftsmanship.map((line) => (
                    <li key={line}>· {line}</li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion('care')}
                className="w-full py-4 flex items-center justify-between text-xs tracking-[0.12em] uppercase text-[#202020] cursor-pointer"
              >
                <span>Material Care</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'care' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'care' && (
                <p className="pb-4 text-xs text-[#88847F] leading-relaxed">
                  {product.careInstructions}
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion('delivery')}
                className="w-full py-4 flex items-center justify-between text-xs tracking-[0.12em] uppercase text-[#202020] cursor-pointer"
              >
                <span>Complimentary Delivery &amp; Packaging</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'delivery' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'delivery' && (
                <p className="pb-4 text-xs text-[#88847F] leading-relaxed">
                  {product.deliveryNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Pieces */}
      <section className="mt-20 pt-14 border-t border-[#E8E1D7]">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#88847F]">
              Complementary Silhouettes
            </p>
            <h2 className="font-serif text-3xl text-[#202020] mt-1">May We Also Suggest</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8">
          {recommended.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Quick Purchase Bar */}
      <div className="lg:hidden fixed bottom-14 inset-x-0 z-30 bg-[#F7F5F0]/95 backdrop-blur-xs border-t border-[#E8E1D7] px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-serif text-sm text-[#202020] truncate">{product.name}</p>
          <p className="text-xs font-medium text-[#202020] tabular-nums">
            {formatPrice(product.price * quantity)}
          </p>
        </div>
        <Button onClick={handleAdd} className="px-5 py-2 min-h-[38px] text-[11px]">
          Add to Bag
        </Button>
      </div>
    </div>
  );
}
