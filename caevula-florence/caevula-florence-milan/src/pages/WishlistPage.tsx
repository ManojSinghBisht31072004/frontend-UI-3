import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/Button';
import { EditorialImage } from '@/src/components/EditorialImage';
import { useStore } from '@/src/context/StoreContext';
import { formatPrice } from '@/src/utils/format';

export function WishlistPage() {
  const { products, wishlist, toggleWishlist, moveWishlistToBag } = useStore();

  const savedProducts = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8E1D7]">
        <div className="space-y-2">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#A99B8A]">
            Personal Archive
          </p>
          <h1 className="font-serif text-4xl lg:text-5xl text-[#202020]">Wishlist</h1>
        </div>
        <p className="text-xs text-[#88847F] tabular-nums">
          {savedProducts.length} {savedProducts.length === 1 ? 'Saved Piece' : 'Saved Pieces'}
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-24 text-center space-y-6">
          <h2 className="font-serif text-3xl text-[#202020]">Your wishlist is currently empty</h2>
          <p className="text-sm text-[#88847F] max-w-md mx-auto">
            Save architectural leather goods and tailored garments to revisit across sessions.
          </p>
          <Link to="/new-arrivals" className="inline-block">
            <Button>Explore New Arrivals</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="border border-[#E8E1D7] bg-[#FFFFFF] flex flex-col justify-between"
            >
              <div>
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-[4/5] bg-[#EFECE5] overflow-hidden"
                >
                  <EditorialImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </Link>
                <div className="p-6 space-y-1.5">
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#88847F]">
                    {product.categoryLabel}
                  </p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="block font-serif text-2xl text-[#202020] hover:text-[#88847F]"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-[#88847F]">{product.subtitle}</p>
                  <p className="pt-2 text-sm font-medium text-[#202020] tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                <Button fullWidth onClick={() => moveWishlistToBag(product.id)}>
                  Move to Bag
                </Button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="w-11 h-[42px] border border-[#E8E1D7] flex items-center justify-center text-[#88847F] hover:text-[#202020] hover:border-[#202020] transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
