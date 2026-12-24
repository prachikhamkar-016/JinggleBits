import { useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Check, ShoppingBag } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  FEATURED_SHOWROOM_IDS,
  SHOWROOM_HOTSPOTS,
  STORE_IMAGES,
  formatCartPrice,
  type CatalogCategoryId,
  type CatalogProduct,
  type LightingMood,
} from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface ShowroomSceneProps {
  onAddToCart: (product: CatalogProduct, variantId: string) => void;
  onExploreCatalogue: (category: CatalogCategoryId) => void;
  onReplayEntrance: () => void;
}

const LIGHTING_CONFIG: Record<
  LightingMood,
  {
    label: string;
    stageBg: string;
    spotlight: string;
    textTone: string;
    subTone: string;
    floorBg: string;
    imageFilter: string;
  }
> = {
  gallery: {
    label: 'Gallery',
    stageBg: 'bg-gradient-to-b from-[#EDE4D8] via-[#E4D8C9] to-[#CFC0AE]',
    spotlight:
      'radial-gradient(ellipse 64% 62% at 50% 42%, rgba(255, 252, 245, 0.72) 0%, rgba(237, 228, 216, 0.1) 68%, rgba(120, 96, 72, 0.18) 100%)',
    textTone: 'text-[#252525]/18',
    subTone: 'text-[#252525]/62',
    floorBg: 'bg-gradient-to-b from-[#C8B9A6] to-[#B6A591]',
    imageFilter: 'brightness(1.02) contrast(1.02)',
  },
  candlelight: {
    label: 'Candlelight',
    stageBg: 'bg-gradient-to-b from-[#3A2318] via-[#2C1912] to-[#1D110C]',
    spotlight:
      'radial-gradient(ellipse 66% 62% at 50% 44%, rgba(235, 180, 92, 0.34) 0%, rgba(143, 29, 44, 0.14) 55%, rgba(18, 10, 8, 0.55) 100%)',
    textTone: 'text-[#D5B46A]/22',
    subTone: 'text-[#FFF8EB]/72',
    floorBg: 'bg-gradient-to-b from-[#2A1912] to-[#140B08]',
    imageFilter: 'brightness(0.96) saturate(1.12) sepia(0.14)',
  },
  twilight: {
    label: 'Twilight',
    stageBg: 'bg-gradient-to-b from-[#16212C] via-[#121B24] to-[#0D131A]',
    spotlight:
      'radial-gradient(ellipse 64% 60% at 50% 42%, rgba(162, 188, 212, 0.25) 0%, rgba(22, 75, 53, 0.12) 55%, rgba(8, 12, 18, 0.6) 100%)',
    textTone: 'text-[#FFF8EB]/14',
    subTone: 'text-[#FFF8EB]/68',
    floorBg: 'bg-gradient-to-b from-[#131C26] to-[#0A0F14]',
    imageFilter: 'brightness(0.92) contrast(1.05) saturate(0.92)',
  },
};

export function ShowroomScene({
  onAddToCart,
  onExploreCatalogue,
  onReplayEntrance,
}: ShowroomSceneProps) {
  const featuredProducts = useMemo(
    () =>
      FEATURED_SHOWROOM_IDS.map((id) => CATALOG_PRODUCTS.find((p) => p.id === id)).filter(
        Boolean
      ) as CatalogProduct[],
    []
  );

  const [activeProductId, setActiveProductId] = useState<string>(featuredProducts[0].id);
  const [selectedVariantByProduct, setSelectedVariantByProduct] = useState<
    Record<string, string>
  >({});
  const [lighting, setLighting] = useState<LightingMood>('gallery');
  const [activeHotspotId, setActiveHotspotId] = useState<string>('grand-tree');
  const [justAdded, setJustAdded] = useState(false);

  const activeProduct =
    featuredProducts.find((p) => p.id === activeProductId) ?? featuredProducts[0];
  const selectedVariantId =
    selectedVariantByProduct[activeProduct.id] ?? activeProduct.variants[0].id;
  const selectedVariant =
    activeProduct.variants.find((v) => v.id === selectedVariantId) ??
    activeProduct.variants[0];
  const effectivePrice = activeProduct.price + (selectedVariant.priceDelta ?? 0);
  const lightTheme = LIGHTING_CONFIG[lighting];

  const handleSelectHotspot = (hotspotId: string, featuredProductId?: string) => {
    setActiveHotspotId(hotspotId);
    if (featuredProductId && FEATURED_SHOWROOM_IDS.includes(featuredProductId)) {
      setActiveProductId(featuredProductId);
    }
  };

  const handleJumpToStage = (featuredProductId?: string) => {
    if (featuredProductId && FEATURED_SHOWROOM_IDS.includes(featuredProductId)) {
      setActiveProductId(featuredProductId);
    }
    document.getElementById('christmas-edit-stage')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  };

  const handleAddFeatured = () => {
    onAddToCart(activeProduct, selectedVariant.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="bg-[#0F1419] text-[#FFF8EB]">
      {/* SCENE 3: Grand Boutique Interior Panorama with Interactive Hotspots */}
      <section
        aria-label="Santora Christmas showroom interior"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#1B120E]"
      >
        <div className="absolute inset-0">
          <ResilientImage
            src={STORE_IMAGES.interior.src}
            alt={STORE_IMAGES.interior.alt}
            fallbackTitle="SANTORA Grand Showroom"
            fallbackTone="dark"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0F1419]/64 via-[#0F1419]/12 to-[#0F1419]/82"
          />
        </div>

        {/* Interactive architectural hotspot pins (desktop & tablet) */}
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          {SHOWROOM_HOTSPOTS.map((spot) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <div
                key={spot.id}
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => handleSelectHotspot(spot.id, spot.featuredProductId)}
                  aria-label={spot.label}
                  className="group relative flex h-10 w-10 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A] rounded-full"
                >
                  <span className="animate-hotspot-ring absolute h-9 w-9 rounded-full border border-[#D5B46A]" />
                  <span
                    className={`relative h-3 w-3 rounded-full transition-transform duration-200 group-hover:scale-125 ${
                      isSelected
                        ? 'bg-[#D5B46A] shadow-[0_0_16px_rgba(213,180,106,0.9)]'
                        : 'bg-[#FFF8EB]'
                    }`}
                  />
                </button>

                {isSelected && (
                  <div className="absolute left-1/2 top-11 w-56 -translate-x-1/2 rounded-lg border border-[#D5B46A]/35 bg-[#12161A]/90 p-3.5 text-left backdrop-blur-md shadow-xl">
                    <p className="font-serif text-[17px] leading-tight text-[#FFF8EB]">
                      {spot.label}
                    </p>
                    <p className="mt-1 text-[12px] font-light leading-snug text-[#FFF8EB]/72">
                      {spot.detail}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        spot.featuredProductId &&
                        FEATURED_SHOWROOM_IDS.includes(spot.featuredProductId)
                          ? handleJumpToStage(spot.featuredProductId)
                          : onExploreCatalogue(spot.targetCategory)
                      }
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.12em] text-[#D5B46A] uppercase hover:text-[#FFF8EB]"
                    >
                      <span>View Piece</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Spacer for fixed top navbar */}
        <div className="h-20 shrink-0" aria-hidden="true" />

        {/* Subtle bottom showroom narrative bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-6 px-6 pb-10 md:flex-row md:items-end md:px-12 md:pb-12">
          <div className="max-w-xl">
            <p className="font-serif text-base italic tracking-[0.16em] text-[#D5B46A]">
              Inside the Boutique
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2.4rem,4.8vw,4.1rem)] font-light leading-[1.06] text-[#FFF8EB] [text-wrap:balance] drop-shadow-[0_4px_22px_rgba(0,0,0,0.45)]">
              Welcome to the Santora Showroom
            </h1>
            <p className="mt-3 text-[15px] font-light leading-[1.68] text-[#FFF8EB]/84">
              Surrounded by fluted burgundy timber, glowing brass lanterns, and our grand
              Nordmann fir—step closer to inspect this season&apos;s featured edit.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleJumpToStage(activeProduct.id)}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#D5B46A] px-7 py-3 text-[12px] font-medium tracking-[0.14em] text-[#0F1419] uppercase transition-colors hover:bg-[#FFF8EB] whitespace-nowrap"
            >
              <span>View The Christmas Edit</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onReplayEntrance}
              className="inline-flex min-h-[48px] items-center rounded-full border border-[#FFF8EB]/28 bg-[#0F1419]/35 px-5 py-3 text-[12px] tracking-[0.1em] text-[#FFF8EB]/86 uppercase backdrop-blur-sm transition-colors hover:border-[#D5B46A] hover:text-[#D5B46A] whitespace-nowrap"
            >
              Replay Entrance
            </button>
          </div>
        </div>
      </section>

      {/* SCENE 4: Cinematic Featured Product Display Stage (inspired by Sandrift 00:04) */}
      <section
        id="christmas-edit-stage"
        aria-labelledby="edit-stage-heading"
        className="grid min-h-[90svh] grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px]"
      >
        {/* Left: Spotlight gallery showcase with subtle reflective floor */}
        <div
          className={`relative flex min-h-[540px] flex-col justify-between overflow-hidden transition-[background] duration-700 ${lightTheme.stageBg}`}
        >
          {/* Dynamic lighting mood spotlight cone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-700"
            style={{ background: lightTheme.spotlight }}
          />

          {/* Top stage caption + subtle edition switcher */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 pt-8 md:px-12">
            <span className={`font-serif text-sm italic tracking-[0.18em] ${lightTheme.subTone}`}>
              Featured Showcase · {activeProduct.sku}
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {featuredProducts.map((item, idx) => {
                const isActive = item.id === activeProduct.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveProductId(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#164B35] text-[#FFF8EB]'
                        : lighting === 'gallery'
                          ? 'bg-[#252525]/8 text-[#252525]/76 hover:bg-[#252525]/16'
                          : 'bg-[#FFF8EB]/10 text-[#FFF8EB]/78 hover:bg-[#FFF8EB]/20'
                    }`}
                  >
                    0{idx + 1} · {item.name.split(' ').slice(0, 2).join(' ')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Central featured product + oversized subtle architectural numeral + reflective floor */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-6 pb-2 md:px-12">
            {/* Large editorial typographic framing */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif text-[clamp(7rem,22vw,17rem)] font-light leading-none tracking-[-0.04em] transition-colors duration-700 ${lightTheme.textTone}`}
            >
              {activeProduct.sku.slice(-2)}
            </div>

            {/* Subtle color aura reflecting chosen finish/ribbon swatch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-16 h-44 w-72 rounded-full opacity-28 blur-[65px] transition-colors duration-500"
              style={{ backgroundColor: selectedVariant.hex }}
            />

            {/* Main hero product frame */}
            <div className="relative z-10 w-full max-w-[540px] overflow-hidden rounded-xl shadow-[0_28px_60px_rgba(0,0,0,0.28)] ring-1 ring-black/10">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#252525]/10">
                <ResilientImage
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt}
                  fallbackTitle={activeProduct.name}
                  fallbackTone="light"
                  className="h-full w-full object-cover object-center transition-[transform,filter] duration-700 ease-out"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(180deg, transparent 58%, ${
                    lighting === 'candlelight'
                      ? 'rgba(213,180,106,0.16)'
                      : lighting === 'twilight'
                        ? 'rgba(20,35,52,0.22)'
                        : 'rgba(255,248,235,0.08)'
                  } 100%)`,
                }}
              />
            </div>

            {/* Subtle reflective floor surface directly beneath the featured display */}
            <div
              aria-hidden="true"
              className="stage-reflection-mask relative z-0 -mt-1 h-24 w-full max-w-[540px] overflow-hidden rounded-b-xl opacity-55 sm:h-28"
            >
              <img
                src={activeProduct.image}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full -scale-y-100 object-cover object-bottom blur-[2.5px]"
                style={{ filter: `${lightTheme.imageFilter} blur(2.5px)` }}
              />
            </div>
          </div>

          {/* Grounded reflective plinth floor band */}
          <div
            aria-hidden="true"
            className={`h-8 w-full border-t border-black/10 transition-colors duration-700 ${lightTheme.floorBg}`}
          />
        </div>

        {/* Right: Sleek Dark Boutique Inspector Panel */}
        <aside className="flex flex-col justify-between bg-[#14181C] p-7 text-[#FFF8EB] sm:p-9 lg:border-l lg:border-[#FFF8EB]/10">
          <div>
            <p className="font-serif text-sm italic tracking-[0.16em] text-[#D5B46A]">
              The Christmas Edit
            </p>
            <h2
              id="edit-stage-heading"
              className="mt-1.5 font-serif text-2xl font-light leading-tight text-[#FFF8EB]"
            >
              Make Every Moment Magical
            </h2>
            <p className="mt-2 text-[13px] font-light leading-[1.6] text-[#FFF8EB]/64">
              Discover beautiful decorations, thoughtful gifts and everything you need to
              make this Christmas unforgettable.
            </p>

            {/* Selected product header */}
            <div className="mt-7 border-t border-[#FFF8EB]/12 pt-6">
              <p className="text-[12px] tracking-[0.08em] text-[#FFF8EB]/56">
                {activeProduct.categoryLabel}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-3xl font-light leading-[1.08] text-[#FFF8EB]">
                  {activeProduct.name}
                </h3>
                <span className="font-sans text-xl font-medium tracking-tight text-[#D5B46A] tabular-nums shrink-0">
                  {formatCartPrice(effectivePrice, 'INR')}
                </span>
              </div>
              <p className="mt-3 text-[13px] font-light leading-[1.65] text-[#FFF8EB]/74">
                {activeProduct.shortDescription}
              </p>
            </div>

            {/* Finish / Variant colour swatches */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-[#FFF8EB]/58">Finish</span>
                <span className="font-medium text-[#FFF8EB]">{selectedVariant.label}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                {activeProduct.variants.map((variant) => {
                  const selected = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() =>
                        setSelectedVariantByProduct((prev) => ({
                          ...prev,
                          [activeProduct.id]: variant.id,
                        }))
                      }
                      aria-label={`Select finish ${variant.label}`}
                      aria-pressed={selected}
                      className={`h-8 w-8 rounded-full border transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A] ${
                        selected
                          ? 'scale-110 border-[#D5B46A] ring-2 ring-[#D5B46A]/40'
                          : 'border-[#FFF8EB]/28 hover:scale-105'
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Lighting Mood segmented control */}
            <div className="mt-6">
              <span className="text-[12px] text-[#FFF8EB]/58">Lighting</span>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#0B0E11] p-1">
                {(['gallery', 'candlelight', 'twilight'] as LightingMood[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setLighting(mode)}
                    className={`rounded-md py-2 text-[12px] font-medium transition-colors ${
                      lighting === mode
                        ? 'bg-[#FFF8EB] text-[#0F1419]'
                        : 'text-[#FFF8EB]/64 hover:text-[#FFF8EB]'
                    }`}
                  >
                    {LIGHTING_CONFIG[mode].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quiet editorial specifications table */}
            <dl className="mt-6 divide-y divide-[#FFF8EB]/10 border-t border-[#FFF8EB]/10 text-[13px]">
              {activeProduct.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#FFF8EB]/54">{spec.label}</dt>
                  <dd className="text-right font-normal text-[#FFF8EB]/92 tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Primary actions */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleAddFeatured}
              className={`group inline-flex min-h-[50px] w-full items-center justify-between rounded-full px-6 text-[12px] font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                justAdded
                  ? 'bg-[#164B35] text-[#FFF8EB]'
                  : 'bg-[#D5B46A] text-[#0F1419] hover:bg-[#FFF8EB]'
              }`}
            >
              <span>{justAdded ? 'Added to Shopping Bag' : 'Add to Cart'}</span>
              {justAdded ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ShoppingBag className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onExploreCatalogue('all')}
              className="group inline-flex min-h-[48px] w-full items-center justify-between rounded-full border border-[#FFF8EB]/26 px-6 text-[12px] font-normal tracking-[0.12em] text-[#FFF8EB] uppercase transition-colors hover:border-[#D5B46A] hover:text-[#D5B46A]"
            >
              <span>Explore the Collection</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </aside>
      </section>
    </div>
  );
}
