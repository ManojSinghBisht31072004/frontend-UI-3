import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { BRAND_CONFIG } from '@/src/config';
import { useStore } from '@/src/context/StoreContext';
import { formatPrice } from '@/src/utils/format';

export function CartPage() {
  const {
    products,
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const resolvedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const qualifiesFreeShipping = cartSubtotal >= BRAND_CONFIG.freeShippingThreshold || cartSubtotal === 0;
  const shippingFee = qualifiesFreeShipping ? 0 : BRAND_CONFIG.standardShippingFee;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="pb-8 border-b border-[#E8E1D7] flex items-end justify-between">
        <div className="space-y-2">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            Client Selection
          </p>
          <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">Shopping Bag</h1>
        </div>
        <Link
          to="/category/all"
          className="text-xs tracking-[0.12em] uppercase text-[#88847F] hover:text-[#202020]"
        >
          Continue Shopping
        </Link>
      </div>

      {resolvedItems.length === 0 ? (
        <div className="py-24 text-center space-y-6">
          <h2 className="font-serif text-3xl text-[#202020]">Your shopping bag is empty</h2>
          <p className="text-sm text-[#88847F] max-w-md mx-auto">
            Explore our Autumn / Winter 2026 leather goods, tailored cashmere, and hand-lasted footwear.
          </p>
          <Link to="/new-arrivals" className="inline-block">
            <Button>Discover New Arrivals</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 divide-y divide-[#E8E1D7] border-t border-b border-[#E8E1D7]">
            {resolvedItems.map(({ product, selectedColor, selectedSize, quantity }) => (
              <div
                key={`${product.id}-${selectedColor}-${selectedSize}`}
                className="py-6 flex gap-5 sm:gap-7"
              >
                <Link
                  to={`/product/${product.slug}`}
                  className="w-24 sm:w-32 aspect-[4/5] bg-[#EFECE5] shrink-0 overflow-hidden"
                >
                  <EditorialImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] tracking-[0.12em] uppercase text-[#88847F]">
                        {product.categoryLabel}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-serif text-xl sm:text-2xl text-[#202020] hover:text-[#88847F]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#88847F]">
                        Shade: {selectedColor} · Size: {selectedSize}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-[#202020] tabular-nums">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[#E8E1D7] bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(product.id, selectedColor, selectedSize, quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#202020] hover:bg-[#F7F5F0] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs tabular-nums">{quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(product.id, selectedColor, selectedSize, quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-[#202020] hover:bg-[#F7F5F0] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id, selectedColor, selectedSize)}
                      className="inline-flex items-center gap-1.5 text-xs text-[#88847F] hover:text-[#202020] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8E1D7] p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-[#202020]">Order Summary</h2>

            <div className="space-y-3 text-sm border-b border-[#E8E1D7] pb-5">
              <div className="flex justify-between">
                <span className="text-[#88847F]">Subtotal</span>
                <span className="text-[#202020] tabular-nums">{formatPrice(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#88847F]">Express Courier</span>
                <span className="text-[#202020] tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="text-xs tracking-[0.14em] uppercase text-[#202020]">Total</span>
              <span className="font-serif text-2xl text-[#202020] tabular-nums">
                {formatPrice(cartSubtotal + shippingFee)}
              </span>
            </div>

            <p className="text-xs text-[#88847F] leading-relaxed">
              {qualifiesFreeShipping
                ? 'Your selection qualifies for complimentary worldwide express delivery in archival packaging.'
                : `Add ${formatPrice(
                    BRAND_CONFIG.freeShippingThreshold - cartSubtotal
                  )} more for complimentary express delivery.`}
            </p>

            <Link to="/checkout" className="block">
              <Button fullWidth>Proceed to Checkout</Button>
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
