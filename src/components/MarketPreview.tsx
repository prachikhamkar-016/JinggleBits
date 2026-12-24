import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { MARKET_CATEGORIES, type MarketCategory } from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface MarketPreviewProps {
  onReturnToWonderland: () => void;
}

const THEME_STYLES: Record<
  MarketCategory['surfaceTheme'],
  {
    bg: string;
    text: string;
    muted: string;
    kicker: string;
    border: string;
    button: string;
    fallbackTone: 'light' | 'dark';
  }
> = {
  frost: {
    bg: 'bg-[#EEF1F4]',
    text: 'text-[#252525]',
    muted: 'text-[#252525]/72',
    kicker: 'text-[#164B35]',
    border: 'border-[#252525]/24',
    button:
      'border-[#252525]/35 text-[#252525] hover:border-[#164B35] hover:bg-[#164B35] hover:text-[#FFF8EB]',
    fallbackTone: 'light',
  },
  stone: {
    bg: 'bg-[#D8CEC2]',
    text: 'text-[#252525]',
    muted: 'text-[#252525]/76',
    kicker: 'text-[#8F1D2C]',
    border: 'border-[#252525]/24',
    button:
      'border-[#252525]/35 text-[#252525] hover:border-[#8F1D2C] hover:bg-[#8F1D2C] hover:text-[#FFF8EB]',
    fallbackTone: 'light',
  },
  cream: {
    bg: 'bg-[#FFF8EB]',
    text: 'text-[#252525]',
    muted: 'text-[#252525]/74',
    kicker: 'text-[#164B35]',
    border: 'border-[#252525]/20',
    button:
      'border-[#164B35]/45 text-[#164B35] hover:border-[#164B35] hover:bg-[#164B35] hover:text-[#FFF8EB]',
    fallbackTone: 'light',
  },
  evergreen: {
    bg: 'bg-[#122D22]',
    text: 'text-[#FFF8EB]',
    muted: 'text-[#FFF8EB]/78',
    kicker: 'text-[#D5B46A]',
    border: 'border-[#FFF8EB]/22',
    button:
      'border-[#D5B46A]/60 text-[#FFF8EB] hover:border-[#D5B46A] hover:bg-[#D5B46A] hover:text-[#0F1419]',
    fallbackTone: 'dark',
  },
};

export function MarketPreview({ onReturnToWonderland }: MarketPreviewProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | MarketCategory['id']>('all');
  const [previewCategory, setPreviewCategory] = useState<MarketCategory | null>(null);

  useEffect(() => {
    if (!previewCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCategory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCategory]);

  const visibleCategories =
    selectedFilter === 'all'
      ? MARKET_CATEGORIES
      : MARKET_CATEGORIES.filter((cat) => cat.id === selectedFilter);

  return (
    <section
      id="market"
      aria-labelledby="market-heading"
      className="relative bg-[#FFF8EB] text-[#252525]"
    >
      {/* Market entrance header band */}
      <div className="border-b border-[#252525]/10 bg-[#FFF8EB] py-20 md:py-24">
        <div className="mx-auto max-w-[1360px] px-6 md:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-serif text-base italic tracking-[0.14em] text-[#8F1D2C]">
                The Winter Boutique
              </p>
              <h2
                id="market-heading"
                className="mt-3 font-serif text-[clamp(2.4rem,4.8vw,4.1rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#252525] [text-wrap:balance]"
              >
                Welcome to the Christmas Market
              </h2>
              <p className="mt-4 max-w-lg text-[15px] font-light leading-[1.7] text-[#252525]/74 sm:text-[16px]">
                Find something special for the most wonderful time of the year.
              </p>
            </div>

            {/* Quiet typographic filter tabs */}
            <div
              role="tablist"
              aria-label="Filter market collections"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#252525]/12 pb-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedFilter === 'all'}
                onClick={() => setSelectedFilter('all')}
                className={`relative pb-1 text-[13px] transition-colors whitespace-nowrap ${
                  selectedFilter === 'all'
                    ? 'font-medium text-[#164B35]'
                    : 'text-[#252525]/58 hover:text-[#252525]'
                }`}
              >
                All Collections
                {selectedFilter === 'all' && (
                  <span className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#164B35]" />
                )}
              </button>

              {MARKET_CATEGORIES.map((category) => {
                const active = selectedFilter === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFilter(category.id)}
                    className={`relative pb-1 text-[13px] transition-colors whitespace-nowrap ${
                      active
                        ? 'font-medium text-[#164B35]'
                        : 'text-[#252525]/58 hover:text-[#252525]'
                    }`}
                  >
                    {category.title.replace('Christmas ', '').replace('Festive ', '')}
                    {active && (
                      <span className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#164B35]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Alternating 50/50 full-bleed editorial showcase cards echoing reference video */}
      <div className="w-full">
        {visibleCategories.map((category, idx) => {
          const theme = THEME_STYLES[category.surfaceTheme];
          const imageFirst = idx % 2 === 1;

          return (
            <article
              key={category.id}
              className={`group grid min-h-[520px] grid-cols-1 lg:min-h-[600px] lg:grid-cols-2 ${theme.bg} ${theme.text}`}
            >
              {/* Text panel */}
              <div
                className={`flex flex-col justify-between p-8 sm:p-12 lg:p-16 xl:p-20 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-3 text-[12px] tracking-[0.12em] tabular-nums">
                  <span className={theme.kicker}>{category.index}</span>
                  <span aria-hidden="true" className="opacity-35">
                    /
                  </span>
                  <span className={`font-serif text-[15px] italic tracking-[0.06em] ${theme.kicker}`}>
                    {category.kicker}
                  </span>
                </div>

                <div className="my-12 max-w-md lg:my-0">
                  <h3 className="font-serif text-[clamp(2.15rem,4vw,3.55rem)] font-light leading-[1.06] tracking-[-0.015em] [text-wrap:balance]">
                    {category.title}
                  </h3>
                  <p className={`mt-5 text-[15px] font-light leading-[1.72] ${theme.muted}`}>
                    {category.shortDescription}
                  </p>

                  <button
                    type="button"
                    onClick={() => setPreviewCategory(category)}
                    className={`group/btn mt-8 inline-flex min-h-[48px] items-center gap-3 rounded-full border px-7 py-3 text-[12px] font-medium tracking-[0.12em] uppercase transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A] whitespace-nowrap ${theme.button}`}
                  >
                    <span>Explore Collection</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[12px] tracking-[0.06em] ${theme.border} ${theme.muted}`}
                >
                  <span className="tabular-nums">{category.pieceCountLabel}</span>
                  <span>Santora Holiday Edition 2026</span>
                </div>
              </div>

              {/* Full-bleed photography panel */}
              <button
                type="button"
                onClick={() => setPreviewCategory(category)}
                aria-label={`Preview ${category.title} collection`}
                className={`relative block min-h-[340px] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D5B46A] sm:min-h-[420px] lg:min-h-full ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <ResilientImage
                  src={category.image}
                  alt={category.imageAlt}
                  fallbackTitle={category.title}
                  fallbackTone={theme.fallbackTone}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1419]/28 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-25"
                />
              </button>
            </article>
          );
        })}
      </div>

      {/* Subtle transition strip linking back upward or preparing for Stage 2 catalogue */}
      <div className="border-t border-[#252525]/10 bg-[#FFF8EB] py-14">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-12">
          <p className="max-w-lg font-serif text-xl font-light italic text-[#252525]/82 sm:text-2xl">
            Every collection opens its full seasonal catalogue in the next chapter of Santora.
          </p>
          <button
            type="button"
            onClick={onReturnToWonderland}
            className="inline-flex items-center gap-2 border-b border-[#252525]/35 pb-1 text-[12px] font-medium tracking-[0.14em] text-[#252525] uppercase transition-colors hover:border-[#8F1D2C] hover:text-[#8F1D2C] whitespace-nowrap"
          >
            <span>Return to Wonderland</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Stage 1 Boutique Collection Preview Drawer */}
      {previewCategory && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-category-title"
        >
          <button
            type="button"
            aria-label="Close collection preview"
            onClick={() => setPreviewCategory(null)}
            className="absolute inset-0 bg-[#0F1419]/65 backdrop-blur-[3px]"
          />

          <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#FFF8EB] text-[#252525] shadow-2xl">
            {/* Drawer media header */}
            <div className="relative h-64 shrink-0 overflow-hidden bg-[#0F1419] sm:h-72">
              <ResilientImage
                src={previewCategory.image}
                alt={previewCategory.imageAlt}
                fallbackTitle={previewCategory.title}
                fallbackTone="dark"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1419]/68 via-transparent to-[#0F1419]/30"
              />

              <button
                type="button"
                onClick={() => setPreviewCategory(null)}
                aria-label="Close preview drawer"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF8EB]/35 bg-[#0F1419]/45 text-[#FFF8EB] backdrop-blur-sm transition-colors hover:border-[#D5B46A] hover:text-[#D5B46A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B46A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-[#FFF8EB]">
                <span className="font-serif text-[15px] italic tracking-[0.1em] text-[#D5B46A]">
                  {previewCategory.index} / {previewCategory.kicker}
                </span>
                <span className="text-[12px] tracking-[0.08em] text-[#FFF8EB]/80 tabular-nums">
                  {previewCategory.pieceCountLabel}
                </span>
              </div>
            </div>

            {/* Drawer editorial body */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
              <div>
                <h3
                  id="drawer-category-title"
                  className="font-serif text-3xl font-light leading-[1.1] text-[#252525] sm:text-4xl"
                >
                  {previewCategory.title}
                </h3>

                <p className="mt-4 text-[15px] font-light leading-[1.75] text-[#252525]/78">
                  {previewCategory.storyDescription}
                </p>

                <div className="mt-8 border-t border-[#252525]/12 pt-6">
                  <p className="text-[12px] font-medium tracking-[0.12em] text-[#164B35] uppercase">
                    Inside this collection
                  </p>
                  <ul className="mt-4 divide-y divide-[#252525]/10">
                    {previewCategory.highlights.map((item) => (
                      <li
                        key={item.label}
                        className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-6"
                      >
                        <span className="font-serif text-lg font-medium text-[#252525]">
                          {item.label}
                        </span>
                        <span className="text-[13px] font-light text-[#252525]/70 sm:text-right">
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick switcher to preview the other market collections */}
                <div className="mt-8 border-t border-[#252525]/12 pt-6">
                  <p className="text-[12px] tracking-[0.08em] text-[#252525]/55">
                    Explore another room
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {MARKET_CATEGORIES.filter((c) => c.id !== previewCategory.id).map((other) => (
                      <button
                        key={other.id}
                        type="button"
                        onClick={() => setPreviewCategory(other)}
                        className="border-b border-transparent pb-0.5 font-serif text-[17px] text-[#252525]/82 transition-colors hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
                      >
                        {other.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 border-t border-[#252525]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[12px] font-light text-[#252525]/62">
                  Full catalogue &amp; bag arriving next stage.
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewCategory(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#164B35] px-7 text-[12px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase transition-colors hover:bg-[#8F1D2C] whitespace-nowrap"
                >
                  Back to Market
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
