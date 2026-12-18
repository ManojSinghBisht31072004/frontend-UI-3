import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '@/src/context/StoreContext';
import { Product } from '@/src/types';
import { formatPrice } from '@/src/utils/format';
import { EditorialImage } from '@/src/components/EditorialImage';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
}

export function ProductCard({ product, aspectClass = 'aspect-[4/5]' }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className={`relative overflow-hidden bg-[#EFECE5] ${aspectClass}`}>
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-[#202020]"
        >
          <EditorialImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            containerClassName="w-full h-full"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-[#F7F5F0]/85 text-[#202020] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${saved ? 'fill-[#202020]' : ''}`} strokeWidth={1.5} />
        </button>
      </div>

      <div className="pt-2.5 sm:pt-4 flex flex-col gap-0.5 sm:gap-1">
        <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[#88847F]">
          <span className="truncate">{product.categoryLabel}</span>
          {product.availability === 'limited-edition' && (
            <span className="hidden sm:inline shrink-0">Numbered Edition</span>
          )}
        </div>
        <Link
          to={`/product/${product.slug}`}
          className="font-serif text-base sm:text-[19px] leading-snug text-[#202020] hover:text-[#88847F] transition-colors line-clamp-2"
        >
          {product.name}
        </Link>
        <p className="text-[11px] sm:text-xs text-[#88847F] line-clamp-1">{product.subtitle}</p>
        <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-medium text-[#202020] tabular-nums">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}
