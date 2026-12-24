import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  Heart,
  Search,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  type CatalogCategoryId,
  type CatalogProduct,
} from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface CatalogueSceneProps {
  activeCategory: CatalogCategoryId;
  onSelectCategory: (category: CatalogCategoryId) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: CatalogProduct, variantId: string) => void;
  onBackToShowroom: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function CatalogueScene({
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBackToShowroom,
}: CatalogueSceneProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogProduct | null>(null);
  const [quickViewVariant, setQuickViewVariant] = useState<string>('');
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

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
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const handleQuickAdd = (product: CatalogProduct, variantId?: string) => {
    const chosenVariant = variantId ?? product.variants[0].id;
    onAddToCart(product, chosenVariant);
    setAddedFeedbackId(product.id);
    window.setTimeout(() => {
      setAddedFeedbackId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="min-h-screen bg-[#FFF8EB] text-[#252525]"
    >
      {/* Fluted deep burgundy architectural header band inspired by Sandrift 00:03 */}
      <div className="bg-fluted-burgundy relative overflow-hidden pt-28 pb-16 text-[#FFF8EB] md:pt-32 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1419]/42 via-transparent to-[#2D080D]/62"
        />

        <div className="relative mx-auto max-w-[1360px] px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <button
                type="button"
                onClick={onBackToShowroom}
                className="mb-5 inline-flex items-center gap-2 text-[12px] tracking-[0.12em] text-[#D5B46A] uppercase transition-colors hover:text-[#FFF8EB]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Showroom</span>
              </button>
              <h1
                id="catalogue-heading"
                className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] font-light leading-[1.03] tracking-[-0.015em] text-[#FFF8EB] [text-wrap:balance]"
              >
                The Christmas Collection
              </h1>
              <p className="mt-3 max-w-xl text-[15px] font-light leading-[1.68] text-[#FFF8EB]/80">
                Curated evergreens, botanical wreaths, wax-sealed hampers, and fluted glass
                illumination crafted for quiet winter gatherings.
              </p>
            </div>

            <div className="text-[13px] tracking-[0.06em] text-[#FFF8EB]/72 tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </div>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter Christmas catalogue categories"
            className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#FFF8EB]/15 pt-6"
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
                  className={`rounded-full px-5 py-2.5 text-[12px] font-medium tracking-[0.08em] transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#FFF8EB] text-[#164B35]'
                      : 'border border-[#FFF8EB]/24 text-[#FFF8EB]/84 hover:border-[#D5B46A] hover:text-[#D5B46A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle utility bar: search & sort */}
      <div className="border-b border-[#252525]/10 bg-[#FFF8EB]">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center md:px-12">
          <div className="relative w-full max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#252525]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trees, wreaths, gifts, lights..."
              aria-label="Search Christmas catalogue"
              className="w-full rounded-full border border-[#252525]/16 bg-white/75 py-2.5 pl-10 pr-4 text-[13px] text-[#252525] placeholder:text-[#252525]/45 focus:border-[#164B35] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <label htmlFor="catalogue-sort" className="text-[12px] text-[#252525]/60">
              Sort by
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-[#252525]/16 bg-white/75 px-4 py-2 text-[13px] text-[#252525] focus:border-[#164B35] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mx-auto max-w-[1360px] px-6 py-14 md:px-12 md:py-18">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="font-serif text-3xl font-light text-[#252525]">
              No matching treasures found
            </p>
            <p className="mt-2 text-[14px] text-[#252525]/64">
              Try clearing your search or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-6 rounded-full bg-[#164B35] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase hover:bg-[#8F1D2C]"
            >
              Show All Collections
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const isWished = wishlistIds.includes(product.id);
              const isAdded = addedFeedbackId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Product media frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EDE6D8]">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B35]"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.name}
                          fallbackTone="light"
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </button>

                      {/* Wishlist toggle */}
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWished
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        aria-pressed={isWished}
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8EB]/90 text-[#252525] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#FFF8EB] hover:text-[#8F1D2C]"
                      >
                        <Heart
                          className={`h-4 w-4 ${isWished ? 'fill-[#8F1D2C] text-[#8F1D2C]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {/* Hover Quick View trigger */}
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="absolute inset-x-3 bottom-3 flex h-9 items-center justify-center gap-2 rounded-full bg-[#0F1419]/82 text-[11px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase opacity-0 backdrop-blur-sm transition-opacity duration-200 hover:bg-[#164B35] group-hover:opacity-100 focus:opacity-100"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Quick View</span>
                      </button>
                    </div>

                    {/* Clean metadata (zero pill clutter) */}
                    <div className="mt-4 flex items-center justify-between gap-2 text-[11px] tracking-[0.06em] text-[#252525]/56">
                      <span>{product.categoryLabel}</span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-[#252525]/76">
                        <Star
                          className="h-3 w-3 fill-[#D5B46A] text-[#D5B46A]"
                          aria-hidden="true"
                        />
                        {product.rating.toFixed(1)}
                        <span className="text-[#252525]/45">({product.reviewCount})</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(product)}
                      className="mt-1.5 block text-left font-serif text-[22px] font-medium leading-snug text-[#252525] transition-colors hover:text-[#164B35]"
                    >
                      {product.name}
                    </button>

                    <p className="mt-1.5 line-clamp-2 text-[13px] font-light leading-[1.55] text-[#252525]/68">
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Aligned price + Add to Cart baseline */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#252525]/10 pt-4">
                    <span className="text-[16px] font-medium text-[#252525] tabular-nums">
                      ${product.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 text-[11px] font-medium tracking-[0.1em] uppercase transition-colors whitespace-nowrap ${
                        isAdded
                          ? 'bg-[#164B35] text-[#FFF8EB]'
                          : 'border border-[#164B35]/40 text-[#164B35] hover:bg-[#164B35] hover:text-[#FFF8EB]'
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
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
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
            className="absolute inset-0 bg-[#0F1419]/68 backdrop-blur-xs"
          />

          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-xl bg-[#FFF8EB] text-[#252525] shadow-2xl md:grid-cols-2">
            <div className="relative aspect-[4/3] w-full bg-[#EDE6D8] md:aspect-auto md:min-h-[460px]">
              <ResilientImage
                src={quickViewProduct.image}
                alt={quickViewProduct.imageAlt}
                fallbackTitle={quickViewProduct.name}
                fallbackTone="light"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[12px] tracking-[0.1em] text-[#8F1D2C]">
                    {quickViewProduct.categoryLabel}
                    {quickViewProduct.badge ? ` · ${quickViewProduct.badge}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close quick view modal"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#252525]/18 text-[#252525] transition-colors hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h2
                  id="quickview-title"
                  className="mt-2 font-serif text-3xl font-light leading-tight text-[#252525]"
                >
                  {quickViewProduct.name}
                </h2>

                <div className="mt-2 flex items-center gap-4 text-[14px]">
                  <span className="text-xl font-medium text-[#164B35] tabular-nums">
                    $
                    {quickViewProduct.price +
                      (quickViewProduct.variants.find((v) => v.id === quickViewVariant)
                        ?.priceDelta ?? 0)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-[#252525]/68 tabular-nums">
                    <Star
                      className="h-3.5 w-3.5 fill-[#D5B46A] text-[#D5B46A]"
                      aria-hidden="true"
                    />
                    {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount}{' '}
                    reviews)
                  </span>
                </div>

                <p className="mt-4 text-[14px] font-light leading-[1.7] text-[#252525]/76">
                  {quickViewProduct.storyDescription}
                </p>

                {/* Finish selector */}
                <div className="mt-6">
                  <p className="text-[12px] text-[#252525]/62">
                    Finish:{' '}
                    <span className="font-medium text-[#252525]">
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
                          aria-label={`Select finish ${v.label}`}
                          className={`h-7 w-7 rounded-full border transition-transform ${
                            active
                              ? 'scale-110 border-[#164B35] ring-2 ring-[#164B35]/30'
                              : 'border-[#252525]/25 hover:scale-105'
                          }`}
                          style={{ backgroundColor: v.hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                <dl className="mt-6 divide-y divide-[#252525]/10 border-t border-[#252525]/10 text-[12px]">
                  {quickViewProduct.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between gap-4 py-2">
                      <dt className="text-[#252525]/56">{spec.label}</dt>
                      <dd className="text-right font-medium text-[#252525] tabular-nums">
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
                    handleQuickAdd(quickViewProduct, quickViewVariant);
                    setQuickViewProduct(null);
                  }}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#164B35] px-6 text-[12px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase transition-colors hover:bg-[#8F1D2C]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(quickViewProduct.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#252525]/22 text-[#252525] transition-colors hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlistIds.includes(quickViewProduct.id)
                        ? 'fill-[#8F1D2C] text-[#8F1D2C]'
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
    </section>
  );
}
