import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import type { CatalogCategoryId, NicheProduct } from '../data/catalogPreview';

interface NicheDetailPanelProps {
  product: NicheProduct;
  index: number;
  total: number;
  visible: boolean;
  isWishlisted: boolean;
  onAddToBag: () => void;
  onToggleWishlist: () => void;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  onExploreGifts?: (category: CatalogCategoryId) => void;
}

/**
 * Refined editorial product detail panel.
 * Strictly anchored BELOW the top navigation bar (md:top-[108px]) so the SANTORA
 * wordmark and tagline never overlap product typography at any viewport height.
 */
export function NicheDetailPanel({
  product,
  index,
  total,
  visible,
  isWishlisted,
  onAddToBag,
  onToggleWishlist,
  onBack,
  onPrev,
  onNext,
  onExploreGifts,
}: NicheDetailPanelProps) {
  const [heartAnimating, setHeartAnimating] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!visible) {
      setRevealed(false);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      setRevealed(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [visible, product.id]);

  const handleWishlist = () => {
    onToggleWishlist();
    setHeartAnimating(true);
    window.setTimeout(() => setHeartAnimating(false), 380);
  };

  const groupStyle = (step: number): React.CSSProperties => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
    transition: revealed
      ? `opacity 420ms ease-out ${step * 115}ms, transform 420ms ease-out ${step * 115}ms`
      : 'opacity 180ms ease-in, transform 180ms ease-in',
  });

  const displayCount = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const isNoelHamper = product.id === 'noel-gift-hamper';

  return (
    <section
      aria-live="polite"
      aria-label={`${product.fullName} product details`}
      className={`fixed inset-x-0 bottom-0 z-30 max-h-[54svh] overflow-y-auto px-5 pb-5 pt-3 sm:px-8 sm:pb-6 md:inset-x-auto md:bottom-7 md:left-9 md:top-[108px] md:flex md:max-h-[calc(100svh-136px)] md:w-[356px] md:flex-col md:justify-center md:p-0 lg:left-12 lg:w-[384px] ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="font-dmsans text-[#F7F0E5]">
        {/* Group 1: Product Number / Collection Label */}
        <p
          style={groupStyle(0)}
          className="text-[10px] font-medium tracking-[0.22em] text-[#D6B46A] uppercase"
        >
          {product.number} · Festive Collection
        </p>

        {/* Group 2: Product Name & Short Description */}
        <div style={groupStyle(1)} className="mt-2.5 md:mt-3.5">
          <h2 className="font-newsreader text-[clamp(1.85rem,3.3vw,2.95rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#F7F0E5] [text-wrap:balance]">
            {product.nameRoman}{' '}
            <em className="font-normal italic text-[#D6B46A]">{product.nameItalic}</em>
          </h2>
          <p className="mt-2.5 max-w-[34ch] text-[13px] font-normal leading-[1.6] text-[#F7F0E5]/82 md:mt-3.5">
            {product.description}
          </p>
        </div>

        {/* Group 3: Clean Specification Rows */}
        <dl
          style={groupStyle(2)}
          className="mt-4 hidden divide-y divide-[#F7F0E5]/14 border-y border-[#F7F0E5]/14 text-[12px] md:mt-6 md:block"
        >
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-[9.5px] font-medium tracking-[0.16em] text-[#F7F0E5]/60 uppercase">
              Category
            </dt>
            <dd className="text-right text-[#F7F0E5]/94">{product.category}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-[9.5px] font-medium tracking-[0.16em] text-[#F7F0E5]/60 uppercase">
              Material
            </dt>
            <dd className="text-right text-[#F7F0E5]/94">{product.material}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-[9.5px] font-medium tracking-[0.16em] text-[#F7F0E5]/60 uppercase">
              {product.specLabel}
            </dt>
            <dd className="text-right text-[#F7F0E5]/94">{product.specValue}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 text-[9.5px] font-medium tracking-[0.16em] text-[#F7F0E5]/60 uppercase">
              Colour
            </dt>
            <dd className="text-right text-[#F7F0E5]/94">{product.colour}</dd>
          </div>
        </dl>

        {/* Compact mobile specification line */}
        <p
          style={groupStyle(2)}
          className="mt-2 text-[11px] leading-relaxed tracking-[0.04em] text-[#F7F0E5]/68 md:hidden"
        >
          {product.category} · {product.material} · {product.specValue} · {product.colour}
        </p>

        {/* Group 4: Price, Primary/Secondary CTAs & Bottom Navigation */}
        <div style={groupStyle(3)} className="mt-4 md:mt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-newsreader text-[clamp(1.7rem,2.6vw,2.2rem)] font-normal leading-none text-[#F7F0E5] tabular-nums">
              {product.priceFormatted}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#F7F0E5]/62 uppercase">
              {product.specValue}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-5">
            <button
              type="button"
              onClick={onAddToBag}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#D6B46A] px-6 text-[11px] font-medium tracking-[0.16em] text-[#141713] uppercase transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#F7F0E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] whitespace-nowrap"
            >
              Add to Bag
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-pressed={isWishlisted}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F7F0E5]/24 px-4 text-[11px] font-normal tracking-[0.14em] text-[#F7F0E5]/86 uppercase transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] whitespace-nowrap"
            >
              <Heart
                className={`h-3.5 w-3.5 transition-colors ${
                  isWishlisted ? 'fill-[#851F32] text-[#D6B46A]' : ''
                } ${heartAnimating ? 'anim-heart-pop' : ''}`}
                aria-hidden="true"
              />
              <span>{isWishlisted ? 'Saved' : 'Add to Wishlist'}</span>
            </button>
          </div>

          {/* Subtle companion link inside Noel Gift Hamper pointing to standalone Santa collectible */}
          {isNoelHamper && onExploreGifts && (
            <button
              type="button"
              onClick={() => onExploreGifts('gifts')}
              className="mt-4 inline-flex items-center gap-1.5 border-b border-[#D6B46A]/45 pb-0.5 text-[11px] tracking-[0.06em] text-[#D6B46A] transition-colors hover:border-[#F7F0E5] hover:text-[#F7F0E5]"
            >
              <span>Discover Santa&apos;s Little Surprise in Gifts &amp; Hampers</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {/* Bottom navigation controls */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F7F0E5]/14 pt-4 md:mt-7">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[34px] items-center gap-2 text-[10.5px] font-medium tracking-[0.16em] text-[#F7F0E5]/88 uppercase transition-colors hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5 stroke-[1.6]" aria-hidden="true" />
              <span>Back to Collection</span>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous product"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0E5]/24 text-[#F7F0E5] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[46px] text-center text-[10.5px] tracking-[0.16em] text-[#F7F0E5]/68 tabular-nums">
                {displayCount}
              </span>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next product"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0E5]/24 text-[#F7F0E5] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
