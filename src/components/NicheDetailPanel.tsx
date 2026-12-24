import { useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import type { NicheProduct } from '../data/catalogPreview';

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
}

/**
 * Reusable editorial product detail panel rendered on the left on desktop
 * and cleanly below the zoomed niche on mobile/tablet.
 * Uses 4 staggered fade-and-rise groups (130ms apart, 420ms ease-out).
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
      ? `opacity 420ms ease-out ${step * 130}ms, transform 420ms ease-out ${step * 130}ms`
      : 'opacity 180ms ease-in, transform 180ms ease-in',
  });

  const displayCount = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section
      aria-live="polite"
      aria-label={`${product.fullName} product details`}
      className={`fixed inset-x-0 bottom-0 z-30 px-6 pb-6 sm:px-8 md:inset-x-auto md:bottom-auto md:left-10 md:top-1/2 md:w-[340px] md:-translate-y-[46%] md:p-0 lg:left-14 lg:w-[360px] ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="font-dmsans text-[#F7F0E5]">
        {/* Group 1: Eyebrow */}
        <p
          style={groupStyle(0)}
          className="text-[10px] font-normal tracking-[0.22em] text-[#F7F0E5]/65 uppercase"
        >
          {product.number} · Festive Collection
        </p>

        {/* Group 2: Product Name (roman + italic gold) & Description */}
        <div style={groupStyle(1)} className="mt-2.5 md:mt-4">
          <h2 className="font-newsreader text-[clamp(2.25rem,4vw,3.2rem)] font-normal leading-[1.02] tracking-[-0.015em] text-[#F7F0E5]">
            {product.nameRoman}{' '}
            <em className="font-normal italic text-[#D6B46A]">{product.nameItalic}</em>
          </h2>
          <p className="mt-2.5 max-w-[320px] text-[13px] font-normal leading-[1.58] text-[#F7F0E5]/82 md:mt-4">
            {product.description}
          </p>
        </div>

        {/* Group 3: Specification Rows (shown prominently on tablet/desktop, compact on tiny phones) */}
        <dl
          style={groupStyle(2)}
          className="mt-5 hidden divide-y divide-[#F7F0E5]/14 border-y border-[#F7F0E5]/14 text-[12px] md:block"
        >
          <div className="flex items-baseline gap-4 py-2.5">
            <dt className="w-[82px] shrink-0 text-[9.5px] tracking-[0.16em] text-[#F7F0E5]/58 uppercase">
              Category
            </dt>
            <dd className="text-[#F7F0E5]/92">{product.category}</dd>
          </div>
          <div className="flex items-baseline gap-4 py-2.5">
            <dt className="w-[82px] shrink-0 text-[9.5px] tracking-[0.16em] text-[#F7F0E5]/58 uppercase">
              Material
            </dt>
            <dd className="text-[#F7F0E5]/92">{product.material}</dd>
          </div>
          <div className="flex items-baseline gap-4 py-2.5">
            <dt className="w-[82px] shrink-0 text-[9.5px] tracking-[0.16em] text-[#F7F0E5]/58 uppercase">
              {product.specLabel}
            </dt>
            <dd className="text-[#F7F0E5]/92">{product.specValue}</dd>
          </div>
          <div className="flex items-baseline gap-4 py-2.5">
            <dt className="w-[82px] shrink-0 text-[9.5px] tracking-[0.16em] text-[#F7F0E5]/58 uppercase">
              Colour
            </dt>
            <dd className="text-[#F7F0E5]/92">{product.colour}</dd>
          </div>
        </dl>

        {/* Compact mobile spec line */}
        <p
          style={groupStyle(2)}
          className="mt-2 text-[11px] tracking-[0.06em] text-[#F7F0E5]/65 md:hidden"
        >
          {product.category} · {product.specValue} · {product.colour}
        </p>

        {/* Group 4: Price, Add to Bag, Wishlist, Navigation Footer */}
        <div style={groupStyle(3)} className="mt-4 md:mt-6">
          <div className="flex items-baseline gap-3">
            <span className="font-newsreader text-[28px] font-normal leading-none text-[#F7F0E5] tabular-nums md:text-[32px]">
              {product.priceFormatted}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-[#F7F0E5]/60 uppercase">
              {product.specValue}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-6 md:mt-5">
            <button
              type="button"
              onClick={onAddToBag}
              className="group relative pb-1.5 text-[10.5px] font-medium tracking-[0.22em] text-[#F7F0E5] uppercase transition-colors hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
            >
              Add to Bag
              <span className="absolute inset-x-0 bottom-0 h-px bg-[#D6B46A] transition-transform duration-300 group-hover:scale-x-105" />
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-pressed={isWishlisted}
              className="inline-flex items-center gap-2 pb-1 text-[10.5px] font-normal tracking-[0.18em] text-[#F7F0E5]/78 uppercase transition-colors hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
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

          {/* Bottom navigation controls */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F7F0E5]/12 pt-4 md:mt-9 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[34px] items-center gap-2 text-[10px] tracking-[0.2em] text-[#F7F0E5]/84 uppercase transition-colors hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] whitespace-nowrap"
            >
              <ArrowLeft className="h-3 w-3 stroke-[1.5]" aria-hidden="true" />
              <span>Back to Collection</span>
            </button>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous product"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0E5]/20 text-[#F7F0E5] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <span className="min-w-[48px] text-center text-[10px] tracking-[0.18em] text-[#F7F0E5]/65 tabular-nums">
                {displayCount}
              </span>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next product"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0E5]/20 text-[#F7F0E5] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
