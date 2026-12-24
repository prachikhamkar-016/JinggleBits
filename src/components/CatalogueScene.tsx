import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  formatCartPrice,
  type CatalogCategoryId,
  type CatalogProduct,
} from '../data/catalogPreview';
import { ProductCard } from './ProductCard';
import { ResilientImage } from './ResilientImage';

interface CatalogueSceneProps {
  activeCategory: CatalogCategoryId;
  onSelectCategory: (category: CatalogCategoryId) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: CatalogProduct, variantId: string) => void;
  onBackToShowroom: () => void;
  onOpenCustomizer: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export function CatalogueScene({
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBackToShowroom,
  onOpenCustomizer,
}: CatalogueSceneProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [quickViewVariant, setQuickViewVariant] = useState<string>('');
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    if (!quickViewProduct) return;
    setQuickViewVariant(quickViewProduct.variants[0].id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = CATALOG_PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const handleAdd = (product: CatalogProduct, variantId?: string) => {
    const chosenVariant = variantId ?? product.variants[0].id;
    onAddToCart(product, chosenVariant);
    setAddedFeedbackId(product.id);
    setToastText(`${product.name} added to your bag`);
    window.setTimeout(() => {
      setAddedFeedbackId((curr) => (curr === product.id ? null : curr));
    }, 1400);
    window.setTimeout(() => {
      setToastText((curr) => (curr === `${product.name} added to your bag` ? null : curr));
    }, 2400);
  };

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="min-h-screen bg-[#F7F0E5] text-[#141713]"
    >
      {/* Editorial Deep Forest & Burgundy Header Band */}
      <div className="bg-fluted-burgundy relative overflow-hidden pt-20 text-[#F7F0E5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#10291F]/80 via-[#10291F]/28 to-[#141713]/72"
        />

        {/* Compact Promotional Banner */}
        <div className="relative border-b border-[#D6B46A]/28 bg-[#10291F]/88 px-6 py-2.5 text-center backdrop-blur-sm">
          <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#D6B46A] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>The Magic of Christmas Starts Here</span>
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        </div>

        <div className="relative mx-auto max-w-[1360px] px-6 pb-12 pt-10 md:px-12 md:pb-16 md:pt-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <button
                type="button"
                onClick={onBackToShowroom}
                className="mb-5 inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.12em] text-[#D6B46A] uppercase transition-colors hover:text-[#F7F0E5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Showroom</span>
              </button>

              <p className="text-[11px] font-medium tracking-[0.22em] text-[#F7F0E5]/72 uppercase">
                SANTORA – The Christmas Market
              </p>

              <h1
                id="catalogue-heading"
                className="mt-2 font-serif text-[clamp(2.4rem,5vw,4.3rem)] font-light leading-[1.04] tracking-[-0.015em] text-[#F7F0E5] [text-wrap:balance]"
              >
                Make This Christmas Magical
              </h1>

              <p className="mt-3 max-w-xl text-[15px] font-light leading-[1.65] text-[#F7F0E5]/84">
                Discover something special for every festive moment.
              </p>
            </div>

            <div className="text-[13px] tracking-[0.06em] text-[#F7F0E5]/78 tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </div>
          </div>

          {/* Working Category Filters */}
          <div
            role="tablist"
            aria-label="Filter Christmas catalogue categories"
            className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-[#F7F0E5]/16 pt-6"
          >
            {CATALOG_CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-[12px] font-medium tracking-[0.06em] transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#D6B46A] text-[#141713] shadow-sm'
                      : 'border border-[#F7F0E5]/28 bg-[#10291F]/38 text-[#F7F0E5]/90 hover:border-[#D6B46A] hover:text-[#D6B46A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search & Sort Utility Bar */}
      <div className="border-b border-[#10291F]/12 bg-[#F7F0E5]">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center md:px-12">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#141713]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name..."
              aria-label="Search Christmas catalogue"
              className="w-full rounded-full border border-[#10291F]/18 bg-white py-2.5 pl-10 pr-10 text-[13.5px] text-[#141713] placeholder:text-[#141713]/45 focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#141713]/45 hover:text-[#851F32]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <label
              htmlFor="catalogue-sort"
              className="text-[12px] font-medium tracking-[0.06em] text-[#141713]/65 uppercase"
            >
              Sort
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-[#10291F]/18 bg-white px-4 py-2.5 text-[13px] text-[#141713] focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Prominent Entry Banner: Design Your Own Christmas Tree */}
      <div className="mx-auto max-w-[1360px] px-6 pt-10 md:px-12 md:pt-12">
        <div
          className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border p-6 text-[#F7F0E5] shadow-xl transition-[background-color,border-color,box-shadow] duration-700 sm:p-8 md:grid-cols-12"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-glow)',
            boxShadow: '0 18px 46px rgba(10, 20, 16, 0.22), inset 0 0 60px var(--theme-glow)',
          }}
        >
          <div className="relative z-10 md:col-span-8">
            <p
              className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase"
              style={{ color: 'var(--theme-accent)' }}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Interactive Studio</span>
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.85rem)] font-light leading-[1.08] text-[#F7F0E5]">
              Design Your Own Christmas Tree
            </h2>
            <p className="mt-2 max-w-xl text-[14.5px] font-light text-[#F7F0E5]/82">
              Your Tree. Your Colours. Your Christmas Magic. Choose your size, ornaments,
              topper, base, and live lighting mood — then add your custom creation to the bag.
            </p>
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full px-7 text-[12px] font-semibold tracking-[0.16em] uppercase transition-[transform,filter] duration-200 hover:-translate-y-0.5 hover:brightness-110"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-on-accent)',
                boxShadow: '0 8px 24px var(--theme-glow)',
              }}
            >
              <span>Start Designing</span>
            </button>
          </div>

          <div className="relative flex justify-center md:col-span-4 md:justify-end">
            <div
              className="relative aspect-[3/4] w-40 overflow-hidden rounded-xl border sm:w-44"
              style={{ borderColor: 'var(--theme-glow)' }}
            >
              <ResilientImage
                src="/src/assets/images/customizer_bare_fir_tree_1798098736494.jpg"
                alt="Evergreen Christmas tree ready to customize"
                fallbackTone="dark"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(60% 55% at 50% 45%, var(--theme-glow) 0%, transparent 72%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-16">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#10291F]/10 bg-white/60 py-20 text-center">
            <p className="font-serif text-3xl font-light text-[#141713]">
              No matching festive treasures found
            </p>
            <p className="mt-2 text-[14px] text-[#141713]/65">
              Try another keyword or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-6 rounded-full bg-[#10291F] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                isAdded={addedFeedbackId === product.id}
                onQuickView={setQuickViewProduct}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={(p) => handleAdd(p)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            aria-label="Close quick view"
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-[#141713]/72 backdrop-blur-[2px]"
          />

          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#D6B46A]/25 bg-[#F7F0E5] text-[#141713] shadow-2xl md:grid-cols-2">
            <div className="relative aspect-square w-full bg-[#EAE1D2] md:aspect-auto md:min-h-[460px]">
              <ResilientImage
                src={quickViewProduct.image}
                alt={quickViewProduct.imageAlt}
                fallbackTitle={quickViewProduct.name}
                fallbackTone="light"
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view modal"
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F0E5]/92 text-[#141713] shadow-md md:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[11px] font-medium tracking-[0.14em] text-[#851F32] uppercase">
                    {quickViewProduct.categoryLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close quick view modal"
                    className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#141713]/18 text-[#141713] transition-colors hover:border-[#851F32] hover:text-[#851F32] md:flex"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h2
                  id="quickview-title"
                  className="mt-2 font-serif text-3xl font-medium leading-tight text-[#141713]"
                >
                  {quickViewProduct.name}
                </h2>

                <p className="mt-2 font-serif text-2xl font-semibold text-[#10291F] tabular-nums">
                  {formatCartPrice(
                    quickViewProduct.price +
                      (quickViewProduct.variants.find((v) => v.id === quickViewVariant)
                        ?.priceDelta ?? 0),
                    'INR'
                  )}
                </p>

                <p className="mt-4 text-[14px] font-normal leading-[1.68] text-[#141713]/76">
                  {quickViewProduct.storyDescription}
                </p>

                {quickViewProduct.variants.length > 1 && (
                  <div className="mt-6">
                    <p className="text-[12px] text-[#141713]/65">
                      Option:{' '}
                      <span className="font-medium text-[#141713]">
                        {quickViewProduct.variants.find((v) => v.id === quickViewVariant)
                          ?.label ?? quickViewProduct.variants[0].label}
                      </span>
                    </p>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {quickViewProduct.variants.map((v) => {
                        const active = v.id === quickViewVariant;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setQuickViewVariant(v.id)}
                            aria-label={`Select option ${v.label}`}
                            className={`h-7 w-7 rounded-full border transition-transform ${
                              active
                                ? 'scale-110 border-[#10291F] ring-2 ring-[#D6B46A]'
                                : 'border-[#141713]/25 hover:scale-105'
                            }`}
                            style={{ backgroundColor: v.hex }}
                          />
                        );
                      })}
                    </div>
                  </div>
                )}

                <dl className="mt-6 divide-y divide-[#10291F]/10 border-t border-[#10291F]/10 text-[12.5px]">
                  {quickViewProduct.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 py-2">
                      <dt className="text-[#141713]/60">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#141713] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleAdd(quickViewProduct, quickViewVariant);
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#10291F] px-6 text-[12px] font-medium tracking-[0.12em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#10291F]/22 text-[#141713] transition-colors hover:border-[#851F32] hover:text-[#851F32]"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlistIds.includes(quickViewProduct.id)
                        ? 'fill-[#851F32] text-[#851F32]'
                        : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Add-to-Bag confirmation toast */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#D6B46A]/55 bg-[#10291F] px-5 py-2.5 text-[12.5px] font-medium text-[#F7F0E5] shadow-xl whitespace-nowrap"
        >
          <Check className="h-4 w-4 text-[#D6B46A]" aria-hidden="true" />
          <span>{toastText}</span>
        </div>
      )}
    </section>
  );
}
