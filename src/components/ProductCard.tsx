import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatCartPrice, type CatalogProduct } from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: CatalogProduct;
  isWishlisted: boolean;
  isAdded: boolean;
  onQuickView: (product: CatalogProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: CatalogProduct) => void;
}

const NICHE_CARD_CROP: Record<string, { scale: number; objectPosition: string }> = {
  'alpine-fir-tree': { scale: 1.24, objectPosition: '50% 62%' },
  'golden-glow': { scale: 1.32, objectPosition: '50% 78%' },
  'winter-wreath': { scale: 1.36, objectPosition: '50% 60%' },
  'starlight-globe': { scale: 1.3, objectPosition: '50% 72%' },
  'noel-gift-hamper': { scale: 1.2, objectPosition: '50% 70%' },
};

export function ProductCard({
  product,
  isWishlisted,
  isAdded,
  onQuickView,
  onToggleWishlist,
  onAddToBag,
}: ProductCardProps) {
  const nicheCrop = NICHE_CARD_CROP[product.id];

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-[#10291F]/10 bg-white/80 p-3 shadow-[0_6px_24px_rgba(16,41,31,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#D6B46A]/65 hover:shadow-[0_14px_34px_rgba(16,41,31,0.11)]">
      <div>
        {/* Product media frame */}
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#EAE1D2]">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10291F]"
          >
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              fallbackTitle={product.name}
              fallbackTone="light"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              style={
                nicheCrop
                  ? {
                      objectPosition: nicheCrop.objectPosition,
                      transform: `scale(${nicheCrop.scale})`,
                    }
                  : { objectPosition: '50% 50%' }
              }
            />
          </button>

          {/* Subtle badge for collector / featured pieces */}
          {product.badge && (
            <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#10291F]/84 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-[#F7F0E5] uppercase backdrop-blur-sm">
              {product.badge}
            </span>
          )}

          {/* Wishlist toggle */}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F0E5]/95 text-[#141713] shadow-sm backdrop-blur-sm transition-colors hover:bg-white hover:text-[#851F32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#851F32]"
          >
            <Heart
              className={`h-4 w-4 transition-transform duration-200 ${
                isWishlisted ? 'scale-110 fill-[#851F32] text-[#851F32]' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {/* Quick View trigger bar */}
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute inset-x-2.5 bottom-2.5 flex h-9 items-center justify-center gap-2 rounded-full bg-[#141713]/84 text-[11px] font-medium tracking-[0.12em] text-[#F7F0E5] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-[#10291F] group-hover:opacity-100 focus:opacity-100 sm:flex"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Clean editorial text block */}
        <div className="px-1 pt-4">
          <p className="text-[11px] font-medium tracking-[0.1em] text-[#851F32] uppercase">
            {product.categoryLabel}
          </p>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="mt-1 block text-left font-serif text-[21px] font-medium leading-snug text-[#141713] transition-colors hover:text-[#10291F]"
          >
            {product.name}
          </button>

          <p className="mt-1.5 line-clamp-2 text-[13px] font-normal leading-[1.52] text-[#141713]/68">
            {product.shortDescription}
          </p>
        </div>
      </div>

      {/* Price + primary Add to Bag action */}
      <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-[#10291F]/10 px-1 pb-1 pt-3.5">
        <span className="font-serif text-[20px] font-semibold text-[#10291F] tabular-nums">
          {formatCartPrice(product.price, 'INR')}
        </span>

        <button
          type="button"
          onClick={() => onAddToBag(product)}
          className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10291F] ${
            isAdded
              ? 'bg-[#851F32] text-[#F7F0E5]'
              : 'bg-[#10291F] text-[#F7F0E5] hover:bg-[#851F32]'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Bag</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
