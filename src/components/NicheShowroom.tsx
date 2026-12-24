import { useCallback, useEffect, useRef, useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import {
  NICHE_PRODUCTS,
  type CatalogCategoryId,
  type NicheProduct,
} from '../data/catalogPreview';
import { NicheDetailPanel } from './NicheDetailPanel';

interface NicheShowroomProps {
  cartCount: number;
  wishlistIds: string[];
  onAddToBag: (product: NicheProduct) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onNavigateHome: () => void;
  onOpenFullCatalogue: (category?: CatalogCategoryId) => void;
}

type ViewMode = 'shelf' | 'zoomIn' | 'detail' | 'switch' | 'zoomOut';

interface CameraTransform {
  x: number;
  y: number;
  scale: number;
}

interface FlyParticle {
  id: number;
  image: string;
  size: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  peakY: number;
}

interface NicheRect {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

/**
 * PART 3: SANTORA Five-Niche Illuminated Christmas Product Showroom.
 * Recreates the PUFFLE chiaroscuro niche wall, glossy reflective stone floor,
 * 1.4s cubic-bezier(0.55, 0, 0.22, 1) camera dolly zoom, blur-streak dimming,
 * staggered editorial panel, and curved parabolic flying Add-to-Bag animation.
 */
export function NicheShowroom({
  cartCount,
  wishlistIds,
  onAddToBag,
  onToggleWishlist,
  onOpenCart,
  onOpenWishlist,
  onNavigateHome,
  onOpenFullCatalogue,
}: NicheShowroomProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('shelf');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [panelVisible, setPanelVisible] = useState(false);
  const [camera, setCamera] = useState<CameraTransform>({ x: 0, y: 0, scale: 1 });
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 820 : false
  );
  const [pillSquishing, setPillSquishing] = useState(false);
  const [bubbleBumping, setBubbleBumping] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [flyParticle, setFlyParticle] = useState<FlyParticle | null>(null);
  const [blurAnimKey, setBlurAnimKey] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const nicheRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const bagBubbleRef = useRef<HTMLSpanElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const isMobileRef = useRef(isMobileLayout);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Measure a niche's untransformed layout rectangle relative to the camera origin
  const getUntransformedNicheRect = useCallback((idx: number): NicheRect | null => {
    const el = nicheRefs.current[idx];
    const camEl = cameraRef.current;
    if (!el || !camEl) return null;

    let x = 0;
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== camEl) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }

    const w = el.offsetWidth;
    const h = el.offsetHeight;
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  }, []);

  const computeTargetTransform = useCallback(
    (idx: number): CameraTransform => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const rect = getUntransformedNicheRect(idx);
      if (!rect) return { x: 0, y: 0, scale: 1 };

      const mobile = W <= 820;
      if (mobile) {
        const S = Math.min((0.64 * W) / rect.w, (0.36 * H) / rect.h);
        const targetX = 0.5 * W;
        const targetY = 0.29 * H;
        return {
          scale: S,
          x: targetX - rect.cx * S,
          y: targetY - rect.cy * S,
        };
      }

      const S = Math.min((0.30 * W) / rect.w, (0.76 * H) / rect.h, 2.38);
      const targetX = W >= 1180 ? 0.65 * W : W >= 1024 ? 0.66 * W : 0.69 * W;
      const targetY = 0.52 * H;
      return {
        scale: S,
        x: targetX - rect.cx * S,
        y: targetY - rect.cy * S,
      };
    },
    [getUntransformedNicheRect]
  );

  // Open a specific niche with 1.4s cinematic dolly zoom
  const openNiche = useCallback(
    (idx: number) => {
      if (viewMode === 'zoomIn' || viewMode === 'zoomOut' || viewMode === 'switch') return;
      clearTimers();

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const nextTarget = computeTargetTransform(idx);

      setHoveredIndex(null);
      setActiveIndex(idx);
      setCamera(nextTarget);
      setBlurAnimKey((k) => k + 1);

      if (reduced) {
        setViewMode('detail');
        setPanelVisible(true);
        return;
      }

      setViewMode('zoomIn');
      setPanelVisible(false);

      const tPanel = window.setTimeout(() => {
        setPanelVisible(true);
      }, 140);

      const tDone = window.setTimeout(() => {
        setViewMode('detail');
      }, 1420);

      timersRef.current.push(tPanel, tDone);
    },
    [clearTimers, computeTargetTransform, viewMode]
  );

  // Return smoothly to the wide 5-niche shelf
  const backToShelf = useCallback(() => {
    if (viewMode !== 'detail' && viewMode !== 'zoomIn') return;
    clearTimers();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPanelVisible(false);

    if (reduced) {
      setCamera({ x: 0, y: 0, scale: 1 });
      setActiveIndex(null);
      setViewMode('shelf');
      return;
    }

    setViewMode('zoomOut');
    setBlurAnimKey((k) => k + 1);
    setCamera({ x: 0, y: 0, scale: 1 });

    const tDone = window.setTimeout(() => {
      setActiveIndex(null);
      setViewMode('shelf');
    }, 1260);

    timersRef.current.push(tDone);
  }, [clearTimers, viewMode]);

  // Smooth dolly slide between neighbouring niches (wraps 05 ↔ 01)
  const stepNiche = useCallback(
    (delta: number) => {
      if (activeIndex === null || (viewMode !== 'detail' && viewMode !== 'switch')) return;
      clearTimers();

      const nextIdx = (activeIndex + delta + NICHE_PRODUCTS.length) % NICHE_PRODUCTS.length;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setPanelVisible(false);

      if (reduced) {
        setActiveIndex(nextIdx);
        setCamera(computeTargetTransform(nextIdx));
        setPanelVisible(true);
        return;
      }

      setViewMode('switch');
      setBlurAnimKey((k) => k + 1);

      const tMove = window.setTimeout(() => {
        setActiveIndex(nextIdx);
        setCamera(computeTargetTransform(nextIdx));
      }, 160);

      const tPanel = window.setTimeout(() => {
        setPanelVisible(true);
      }, 420);

      const tDone = window.setTimeout(() => {
        setViewMode('detail');
      }, 1520);

      timersRef.current.push(tMove, tPanel, tDone);
    },
    [activeIndex, clearTimers, computeTargetTransform, viewMode]
  );

  // Keyboard navigation inside detail view (←, →, Escape)
  useEffect(() => {
    if (viewMode === 'shelf') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        backToShelf();
      } else if (e.key === 'ArrowRight') {
        stepNiche(1);
      } else if (e.key === 'ArrowLeft') {
        stepNiche(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [backToShelf, stepNiche, viewMode]);

  // Responsive breakpoint check & live camera recalibration on resize
  useEffect(() => {
    const onResize = () => {
      const nowMobile = window.innerWidth <= 820;
      if (nowMobile !== isMobileRef.current) {
        isMobileRef.current = nowMobile;
        setIsMobileLayout(nowMobile);
        clearTimers();
        setPanelVisible(false);
        setActiveIndex(null);
        setViewMode('shelf');
        setCamera({ x: 0, y: 0, scale: 1 });
        return;
      }
      if (activeIndex !== null && viewMode === 'detail') {
        setCamera(computeTargetTransform(activeIndex));
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, clearTimers, computeTargetTransform, viewMode]);

  // Parabolic Add-to-Bag flying thumbnail animation
  const handleAddToBagAnimated = useCallback(() => {
    if (activeIndex === null) return;
    const product = NICHE_PRODUCTS[activeIndex];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerLanding = () => {
      onAddToBag(product);
      setPillSquishing(true);
      setBubbleBumping(true);
      setToastMessage('Added to your bag.');
      window.setTimeout(() => setPillSquishing(false), 450);
      window.setTimeout(() => setBubbleBumping(false), 500);
      window.setTimeout(() => setToastMessage(null), 2250);
    };

    const nicheEl = nicheRefs.current[activeIndex];
    const bubbleEl = bagBubbleRef.current;

    if (reduced || !nicheEl || !bubbleEl) {
      triggerLanding();
      return;
    }

    const nRect = nicheEl.getBoundingClientRect();
    const bRect = bubbleEl.getBoundingClientRect();
    const side = Math.min(nRect.width * 0.72, nRect.height * 0.44);

    const startX = nRect.left + nRect.width / 2 - side / 2;
    const startY = nRect.top + nRect.height * product.flyCenterYRatio - side / 2;
    const endX = bRect.left + bRect.width / 2 - side / 2;
    const endY = bRect.top + bRect.height / 2 - side / 2;
    const peakY = Math.max(bRect.top - 18 - side / 2, 6 - side * 0.39);

    const id = Date.now();
    setFlyParticle({
      id,
      image: product.image,
      size: side,
      startX,
      startY,
      endX,
      endY,
      peakY,
    });

    const tLand = window.setTimeout(() => {
      setFlyParticle(null);
      triggerLanding();
    }, 900);

    timersRef.current.push(tLand);
  }, [activeIndex, onAddToBag]);

  const isZoomed = viewMode !== 'shelf' && viewMode !== 'zoomOut';
  const activeProduct = activeIndex !== null ? NICHE_PRODUCTS[activeIndex] : null;

  // Blur class applied cleanly to non-active niches, wall & floor
  const getDimFilterClass = (isTargetNiche: boolean) => {
    if (isTargetNiche) return '';
    if (viewMode === 'zoomIn') return 'anim-niche-blur-in';
    if (viewMode === 'zoomOut') return 'anim-niche-blur-out';
    if (viewMode === 'switch') return 'anim-niche-blur-pulse';
    if (viewMode === 'detail') return 'brightness-[0.32] blur-[1.8px]';
    return 'brightness-100 blur-0';
  };

  const cameraTransition =
    viewMode === 'zoomOut'
      ? 'transform 1250ms cubic-bezier(0.5, 0, 0.3, 1)'
      : 'transform 1400ms cubic-bezier(0.55, 0, 0.22, 1)';

  return (
    <div
      ref={stageRef}
      className="font-dmsans fixed inset-0 overflow-hidden bg-[#0A130F] text-[#F7F0E5] select-none"
    >
      {/* CAMERA LAYER: dark forest-green stone wall + 5 illuminated niches + glossy reflective floor */}
      <div
        ref={cameraRef}
        className="absolute inset-0 origin-top-left will-change-transform"
        style={{
          transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})`,
          transition: cameraTransition,
        }}
      >
        {/* Oversized seamless backdrop covering edges during edge-niche zoom */}
        <div
          key={`wall-${blurAnimKey}-${viewMode === 'switch' ? activeIndex : 'base'}`}
          aria-hidden="true"
          className={`niche-stone-wall absolute -inset-[80%] transition-[filter] duration-500 ${getDimFilterClass(
            false
          )}`}
        />

        {/* Ambient dark stone floor band beneath the horizontal shelf */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-[-80%] bottom-[-80%] top-[69%] bg-gradient-to-b from-[#0E1813]/92 via-[#0A0F0D] to-[#060908] transition-[filter] duration-500 ${getDimFilterClass(
            false
          )}`}
        />

        {/* DESKTOP: Single Horizontal Row of 5 Illuminated Niches */}
        {!isMobileLayout ? (
          <div className="relative flex h-full w-full flex-col items-center justify-center px-[4vw] pb-[15vh] pt-[12vh]">
            <div className="relative grid w-full max-w-[1380px] grid-cols-5 gap-[2.6vw]">
              {NICHE_PRODUCTS.map((product, idx) => {
                const isSelected = activeIndex === idx && isZoomed;
                const isHovered = hoveredIndex === idx && viewMode === 'shelf';
                const glowActive = isSelected || isHovered;

                return (
                  <div key={product.id} className="relative flex flex-col items-center">
                    <button
                      ref={(el) => {
                        nicheRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => openNiche(idx)}
                      onMouseEnter={() => {
                        if (viewMode === 'shelf') setHoveredIndex(idx);
                      }}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => {
                        if (viewMode === 'shelf') setHoveredIndex(idx);
                      }}
                      onBlur={() => setHoveredIndex(null)}
                      aria-label={`${product.fullName}, ${product.priceFormatted}`}
                      className={`group relative aspect-[3/4.85] w-full overflow-hidden rounded-[2px] border border-[#D6B46A]/22 bg-[#0E1B15] shadow-[0_24px_60px_rgba(0,0,0,0.68),inset_0_0_24px_rgba(0,0,0,0.65)] transition-[filter,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#10291F] ${
                        isSelected
                          ? 'z-20 border-[#D6B46A]/70 brightness-[1.06]'
                          : isHovered
                            ? 'z-10 border-[#D6B46A]/65'
                            : 'z-10'
                      } ${getDimFilterClass(isSelected)}`}
                    >
                      {/* Tailored niche product photograph cropped identically inside walnut/brass bezel */}
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        loading="eager"
                        decoding="sync"
                        referrerPolicy="no-referrer"
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        style={{
                          transform: `scale(${product.cropScale})`,
                          objectPosition: product.cropPosition,
                        }}
                      />

                      {/* Warm overhead spotlight glow intensification on hover & selection */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-300 ease-out"
                        style={{
                          opacity: glowActive ? 0.92 : 0,
                          boxShadow: 'inset 0 0 38px 6px rgba(214, 180, 106, 0.5)',
                          background:
                            'radial-gradient(65% 46% at 50% 60%, rgba(255, 224, 168, 0.24) 0%, transparent 72%)',
                        }}
                      />

                      {/* Crisp hairline inner antique-gold bevel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 border border-[#D6B46A]/18"
                      />
                    </button>

                    {/* Glossy dark floor reflection beneath each lit niche */}
                    <div
                      aria-hidden="true"
                      className={`niche-floor-reflection-mask pointer-events-none mt-2 h-[14vh] w-full overflow-hidden opacity-45 ${getDimFilterClass(
                        false
                      )}`}
                    >
                      <img
                        src={product.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full -scale-y-100 object-cover blur-[2.5px]"
                        style={{
                          objectPosition: product.cropPosition,
                          transform: `scaleY(-1) scale(${product.cropScale})`,
                        }}
                      />
                    </div>

                    {/* Hover label beneath niche (smooth 250ms reveal) */}
                    <div
                      className={`pointer-events-none absolute top-[calc(100%-13.5vh)] z-20 flex flex-col items-center whitespace-nowrap text-center transition-opacity duration-250 ease-out ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <span className="font-newsreader text-[19px] font-normal tracking-[-0.005em] text-[#F7F0E5]">
                        {product.fullName}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-normal tracking-[0.2em] text-[#F7F0E5]/78 tabular-nums">
                        <Heart className="h-2.5 w-2.5 stroke-[1.6] text-[#D6B46A]" aria-hidden="true" />
                        <span>
                          {product.number} · {product.priceFormatted}
                        </span>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* MOBILE & TABLET: 2-over-3 Niche Layout on one dark forest-green stone wall */
          <div className="relative flex h-full w-full flex-col items-center justify-start px-5 pt-[104px]">
            {/* Top row: 2 niches */}
            <div className="grid w-full max-w-[360px] grid-cols-2 gap-4 px-4">
              {NICHE_PRODUCTS.slice(0, 2).map((product, idx) => {
                const isSelected = activeIndex === idx && isZoomed;
                return (
                  <div key={product.id} className="flex flex-col items-center">
                    <button
                      ref={(el) => {
                        nicheRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => openNiche(idx)}
                      aria-label={`${product.fullName}, ${product.priceFormatted}`}
                      className={`relative aspect-[3/4.6] w-full overflow-hidden rounded-[2px] border bg-[#0E1B15] shadow-[0_14px_30px_rgba(0,0,0,0.65)] ${
                        isSelected
                          ? 'z-20 border-[#D6B46A]/80 brightness-[1.08]'
                          : 'border-[#D6B46A]/24'
                      } ${getDimFilterClass(isSelected)}`}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                        style={{
                          transform: `scale(${product.cropScale})`,
                          objectPosition: product.cropPosition,
                        }}
                      />
                    </button>
                    <div
                      className={`mt-1.5 text-center transition-opacity duration-250 ${
                        isZoomed ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <p className="font-newsreader text-[14px] leading-tight text-[#F7F0E5]">
                        {product.fullName}
                      </p>
                      <p className="text-[9px] tracking-[0.16em] text-[#F7F0E5]/65 tabular-nums">
                        {product.priceFormatted}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom row: 3 niches with subtle glossy reflections below */}
            <div className="mt-5 grid w-full max-w-[400px] grid-cols-3 gap-3">
              {NICHE_PRODUCTS.slice(2, 5).map((product, offset) => {
                const idx = offset + 2;
                const isSelected = activeIndex === idx && isZoomed;
                return (
                  <div key={product.id} className="flex flex-col items-center">
                    <button
                      ref={(el) => {
                        nicheRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => openNiche(idx)}
                      aria-label={`${product.fullName}, ${product.priceFormatted}`}
                      className={`relative aspect-[3/4.6] w-full overflow-hidden rounded-[2px] border bg-[#0E1B15] shadow-[0_14px_30px_rgba(0,0,0,0.65)] ${
                        isSelected
                          ? 'z-20 border-[#D6B46A]/80 brightness-[1.08]'
                          : 'border-[#D6B46A]/24'
                      } ${getDimFilterClass(isSelected)}`}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                        style={{
                          transform: `scale(${product.cropScale})`,
                          objectPosition: product.cropPosition,
                        }}
                      />
                    </button>
                    <div
                      className={`niche-floor-reflection-mask mt-1 h-10 w-full overflow-hidden opacity-28 ${getDimFilterClass(
                        false
                      )}`}
                    >
                      <img
                        src={product.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full -scale-y-100 object-cover blur-[1.5px]"
                      />
                    </div>
                    <div
                      className={`-mt-9 text-center transition-opacity duration-250 ${
                        isZoomed ? 'opacity-0' : 'opacity-100'
                      }`}
                    >
                      <p className="font-newsreader text-[12px] leading-tight text-[#F7F0E5]">
                        {product.fullName}
                      </p>
                      <p className="text-[8.5px] tracking-[0.14em] text-[#F7F0E5]/65 tabular-nums">
                        {product.priceFormatted}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Left-side / Bottom editorial gradient shade when zoomed into a product */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-20 transition-opacity duration-[1400ms] ease-out ${
          isZoomed ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background: isMobileLayout
            ? 'linear-gradient(180deg, rgba(10,14,12,0.42) 0%, rgba(10,14,12,0.12) 18%, rgba(10,14,12,0.12) 42%, rgba(10,14,12,0.92) 52%, rgba(10,14,12,0.98) 100%)'
            : 'linear-gradient(90deg, rgba(10,14,12,0.96) 0%, rgba(10,14,12,0.92) 30%, rgba(10,14,12,0.38) 47%, rgba(10,14,12,0) 62%)',
        }}
      />

      {/* Unified, mathematically aligned top navigation header */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between gap-4 px-5 sm:h-[80px] sm:px-9 lg:px-12">
        {/* Left: Compact SANTORA brand lockup */}
        <button
          type="button"
          onClick={onNavigateHome}
          aria-label="Santora home"
          className="block shrink-0 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A]"
        >
          <span className="font-newsreader block text-[17px] font-normal leading-none tracking-[0.28em] text-[#F7F0E5] sm:text-[20px]">
            SANTORA
          </span>
          <span className="mt-1.5 block font-newsreader text-[7.5px] font-normal leading-none tracking-[0.24em] text-[#F7F0E5]/74 uppercase sm:text-[8.5px]">
            The Christmas Market
          </span>
        </button>

        {/* Center floating shop pill (Collection · Bag [counter]) */}
        <nav
          aria-label="Showroom shop navigation"
          className={`flex h-[38px] shrink-0 items-center rounded-full border border-[#F7F0E5]/22 bg-[#141713]/68 pl-4 pr-2 text-[12px] text-[#F7F0E5] backdrop-blur-md md:absolute md:left-1/2 md:top-1/2 md:h-[42px] md:-translate-x-1/2 md:-translate-y-1/2 md:pl-5 md:pr-2.5 md:text-[13px] ${
            pillSquishing
              ? isMobileLayout
                ? 'anim-pill-squish-mobile'
                : 'anim-pill-squish'
              : ''
          }`}
        >
          <button
            type="button"
            onClick={() => (isZoomed ? backToShelf() : onOpenFullCatalogue('all'))}
            className="whitespace-nowrap transition-colors hover:text-[#D6B46A]"
          >
            Collection
          </button>

          <span aria-hidden="true" className="mx-2.5 text-[#F7F0E5]/55 md:mx-3.5">
            ·
          </span>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[#D6B46A]"
          >
            <ShoppingBag className="hidden h-3.5 w-3.5 sm:inline" aria-hidden="true" />
            <span>Bag</span>
            <span
              ref={bagBubbleRef}
              className={`inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#F7F0E5] px-1 text-[10.5px] font-medium text-[#141713] tabular-nums ${
                bubbleBumping ? 'anim-bubble-bump' : ''
              }`}
            >
              {cartCount}
            </span>
          </button>
        </nav>

        {/* Right: Wishlist & Full Catalogue (aligned identically to center pill) */}
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistIds.length} saved)`}
            className="inline-flex h-9 items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#F7F0E5]/82 uppercase transition-colors hover:text-[#D6B46A] whitespace-nowrap"
          >
            <Heart
              className={`h-3.5 w-3.5 ${wishlistIds.length > 0 ? 'fill-[#851F32] text-[#D6B46A]' : ''}`}
              aria-hidden="true"
            />
            <span>Wishlist</span>
            <span className="text-[#F7F0E5]/60 tabular-nums">({wishlistIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenFullCatalogue('all')}
            className="inline-flex h-9 items-center border-b border-transparent text-[11px] font-medium tracking-[0.14em] text-[#F7F0E5]/78 uppercase transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] whitespace-nowrap"
          >
            Full Catalogue
          </button>
        </div>
      </header>

      {/* Subtle shelf-only interaction hint cleanly beneath header */}
      <p
        className={`pointer-events-none fixed left-9 top-[84px] z-20 hidden font-newsreader text-[9px] tracking-[0.26em] text-[#F7F0E5]/62 uppercase transition-opacity duration-300 md:block lg:left-12 ${
          isZoomed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Select a product to discover
      </p>

      {/* BOTTOM EDITORIAL INTRO COPY (shelf state only) */}
      <div
        className={`fixed inset-x-0 bottom-5 z-20 px-6 text-center transition-opacity duration-300 sm:bottom-8 ${
          isZoomed ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
        }`}
      >
        <p className="font-newsreader text-[10px] tracking-[0.22em] text-[#D6B46A] uppercase sm:text-[12.5px]">
          SANTORA · The Festive Collection
        </p>
        <h1 className="mt-2 font-newsreader text-[clamp(2.2rem,5.2vw,4.35rem)] font-normal leading-[1] tracking-[-0.015em] text-[#F7F0E5]">
          Find Your <em className="italic text-[#F7F0E5]">Christmas</em> Magic
        </h1>
        <p className="mx-auto mt-2.5 max-w-xl text-[13px] font-normal leading-[1.5] text-[#F7F0E5]/86 sm:mt-3.5 sm:text-[15px]">
          Five carefully curated festive favourites, made to bring warmth, wonder and joy
          into your home.
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenFullCatalogue('all')}
            className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#D6B46A]/70 bg-[#10291F]/80 px-5 text-[11px] font-medium tracking-[0.16em] text-[#F7F0E5] uppercase backdrop-blur-sm transition-colors hover:bg-[#D6B46A] hover:text-[#141713]"
          >
            Explore Collection
          </button>
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Open wishlist (${wishlistIds.length} saved)`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#F7F0E5]/28 bg-[#141713]/72 px-4 text-[11px] font-medium tracking-[0.14em] text-[#F7F0E5] uppercase backdrop-blur-sm transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] md:hidden"
          >
            <Heart
              className={`h-3.5 w-3.5 ${wishlistIds.length > 0 ? 'fill-[#851F32] text-[#D6B46A]' : ''}`}
              aria-hidden="true"
            />
            <span className="tabular-nums">{wishlistIds.length}</span>
          </button>
        </div>
      </div>

      {/* PRODUCT DETAIL PANEL (staggered entrance while zoomed) */}
      {activeProduct && activeIndex !== null && (
        <NicheDetailPanel
          product={activeProduct}
          index={activeIndex}
          total={NICHE_PRODUCTS.length}
          visible={panelVisible}
          isWishlisted={wishlistIds.includes(activeProduct.id)}
          onAddToBag={handleAddToBagAnimated}
          onToggleWishlist={() => onToggleWishlist(activeProduct.id)}
          onBack={backToShelf}
          onPrev={() => stepNiche(-1)}
          onNext={() => stepNiche(1)}
          onExploreGifts={onOpenFullCatalogue}
        />
      )}

      {/* PARABOLIC FLYING THUMBNAIL -> BAG BUBBLE */}
      {flyParticle && (
        <div
          key={flyParticle.id}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[9999]"
          style={{
            width: `${flyParticle.size}px`,
            height: `${flyParticle.size}px`,
            transform: `translate3d(${flyParticle.endX}px, 0, 0)`,
            transition: 'transform 702ms cubic-bezier(0.4, 0, 0.3, 1)',
            animation: `none`,
          }}
          ref={(el) => {
            if (!el) return;
            el.style.transition = 'none';
            el.style.transform = `translate3d(${flyParticle.startX}px, 0, 0)`;
            void el.offsetWidth;
            el.style.transition = 'transform 702ms cubic-bezier(0.4, 0, 0.3, 1)';
            el.style.transform = `translate3d(${flyParticle.endX}px, 0, 0)`;
          }}
        >
          <div
            className="anim-fly-inner h-full w-full overflow-hidden border border-[#F7F0E5]/20 shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
            style={
              {
                '--fly-start-y': `${flyParticle.startY}px`,
                '--fly-peak-y': `${flyParticle.peakY}px`,
                '--fly-end-y': `${flyParticle.endY}px`,
              } as React.CSSProperties
            }
          >
            <img
              src={flyParticle.image}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-bottom"
            />
          </div>
        </div>
      )}

      {/* Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="anim-toast pointer-events-none fixed left-1/2 top-[76px] z-50 rounded-full border border-[#D6B46A]/45 bg-[#10291F]/92 px-5 py-2 text-[12px] tracking-[0.08em] text-[#F7F0E5] shadow-lg backdrop-blur-md whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
