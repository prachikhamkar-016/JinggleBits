import { useEffect, useState } from 'react';
import { Heart, Menu, ShoppingBag, Volume2, VolumeX, X } from 'lucide-react';
import type { CatalogCategoryId, SceneId } from '../data/catalogPreview';

interface NavbarProps {
  currentScene: SceneId;
  activeCategory: CatalogCategoryId;
  soundEnabled: boolean;
  cartCount: number;
  wishlistCount: number;
  onToggleSound: () => void;
  onNavigateHome: () => void;
  onNavigateDiscover: () => void;
  onNavigateStory: () => void;
  onEnterShop: () => void;
  onOpenShowroom: () => void;
  onOpenCatalogue: (category: CatalogCategoryId) => void;
  onOpenCustomizer: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

export function Navbar({
  currentScene,
  activeCategory,
  soundEnabled,
  cartCount,
  wishlistCount,
  onToggleSound,
  onNavigateHome,
  onNavigateDiscover,
  onNavigateStory,
  onEnterShop,
  onOpenShowroom,
  onOpenCatalogue,
  onOpenCustomizer,
  onOpenCart,
  onOpenWishlist,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isWonderland = currentScene === 'wonderland';
  const solidHeader = scrolled || mobileMenuOpen || currentScene !== 'wonderland';

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solidHeader
          ? 'border-b border-[#FFF8EB]/12 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#0F1419]/58 to-transparent'
      }`}
      style={
        solidHeader
          ? {
              backgroundColor: 'color-mix(in srgb, var(--theme-background) 86%, transparent)',
              borderBottomColor: 'var(--theme-glow)',
            }
          : undefined
      }
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-6 md:h-20 md:px-10">
        {/* Zone 1: Minimal SANTORA wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(onNavigateHome)}
          className="font-serif text-xl font-medium tracking-[0.26em] text-[#FFF8EB] transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D5B46A] whitespace-nowrap shrink-0 md:text-2xl"
        >
          SANTORA
        </button>

        {/* Zone 2: Scene-aware navigation links */}
        {isWonderland ? (
          <nav aria-label="Primary navigation" className="hidden items-center gap-10 md:flex">
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateDiscover)}
              className="group relative py-1 text-[13px] font-normal tracking-[0.06em] text-[#FFF8EB]/85 transition-colors duration-200 hover:text-[#FFF8EB] whitespace-nowrap shrink-0"
            >
              Discover
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D5B46A] transition-transform duration-300 group-hover:scale-x-100" />
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateStory)}
              className="group relative py-1 text-[13px] font-normal tracking-[0.06em] text-[#FFF8EB]/85 transition-colors duration-200 hover:text-[#FFF8EB] whitespace-nowrap shrink-0"
            >
              Our Story
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D5B46A] transition-transform duration-300 group-hover:scale-x-100" />
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick(onEnterShop)}
              className="group relative py-1 text-[13px] font-normal tracking-[0.06em] text-[#D5B46A] transition-colors duration-200 hover:text-[#FFF8EB] whitespace-nowrap shrink-0"
            >
              Enter Shop
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#FFF8EB] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          </nav>
        ) : (
          <nav aria-label="Boutique navigation" className="hidden items-center gap-6 lg:flex">
            <button
              type="button"
              onClick={() => handleLinkClick(onNavigateHome)}
              className="text-[13px] font-normal tracking-[0.04em] text-[#FFF8EB]/80 transition-colors hover:text-[#D5B46A] whitespace-nowrap shrink-0"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenShowroom)}
              className={`text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                currentScene === 'showroom'
                  ? 'text-[#D5B46A]'
                  : 'text-[#FFF8EB]/80 hover:text-[#D5B46A]'
              }`}
            >
              Showroom
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onOpenCatalogue('all'))}
              className={`text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                currentScene === 'catalogue' && activeCategory === 'all'
                  ? 'text-[#D5B46A]'
                  : 'text-[#FFF8EB]/80 hover:text-[#D5B46A]'
              }`}
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onOpenCatalogue('gifts'))}
              className={`text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                currentScene === 'catalogue' && activeCategory === 'gifts'
                  ? 'text-[#D5B46A]'
                  : 'text-[#FFF8EB]/80 hover:text-[#D5B46A]'
              }`}
            >
              Gifts
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(() => onOpenCatalogue('decorations'))}
              className={`text-[13px] tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                currentScene === 'catalogue' && activeCategory === 'decorations'
                  ? 'text-[#D5B46A]'
                  : 'text-[#FFF8EB]/80 hover:text-[#D5B46A]'
              }`}
            >
              Decorations
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onOpenCustomizer)}
              className="rounded-full border px-3.5 py-1 text-[12px] font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0"
              style={{
                borderColor:
                  currentScene === 'customizer'
                    ? 'var(--theme-accent)'
                    : 'rgba(255,248,235,0.28)',
                backgroundColor:
                  currentScene === 'customizer' ? 'var(--theme-accent)' : 'transparent',
                color:
                  currentScene === 'customizer' ? 'var(--theme-on-accent)' : 'var(--theme-highlight)',
              }}
            >
              Customize Tree
            </button>
          </nav>
        )}

        {/* Zone 3: Sound toggle + Wishlist + Cart + Mobile menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute winter ambiance' : 'Play winter ambiance'}
            aria-pressed={soundEnabled}
            className="flex h-9 items-center gap-1.5 rounded-full border border-[#FFF8EB]/22 bg-[#0F1419]/28 px-3 text-[12px] tracking-[0.05em] text-[#FFF8EB]/90 backdrop-blur-sm transition-colors hover:border-[#D5B46A]/65 hover:text-[#D5B46A] whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#D5B46A]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">{soundEnabled ? 'Sound On' : 'Sound'}</span>
          </button>

          {!isWonderland && (
            <>
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Open wishlist (${wishlistCount} saved)`}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF8EB]/22 text-[#FFF8EB]/90 transition-colors hover:border-[#D5B46A] hover:text-[#D5B46A]"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8F1D2C] px-1 text-[10px] font-medium text-[#FFF8EB] tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Open shopping cart (${cartCount} items)`}
                className="relative flex h-9 items-center gap-1.5 rounded-full border border-[#D5B46A]/55 bg-[#D5B46A]/15 px-3 text-[#FFF8EB] transition-colors hover:bg-[#D5B46A] hover:text-[#0F1419]"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-[12px] font-medium tabular-nums">{cartCount}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF8EB]/22 text-[#FFF8EB] transition-colors hover:border-[#D5B46A] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#FFF8EB]/10 bg-[#0F1419]/96 px-6 py-6 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {isWonderland ? (
              <>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onNavigateDiscover)}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Discover
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onNavigateStory)}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Our Story
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onEnterShop)}
                  className="mt-4 flex min-h-[48px] items-center justify-center rounded-full bg-[#D5B46A] px-6 text-[13px] font-medium tracking-[0.08em] text-[#0F1419] hover:bg-[#FFF8EB]"
                >
                  Enter the Christmas Market
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onNavigateHome)}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Home
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onOpenShowroom)}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Showroom
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(() => onOpenCatalogue('all'))}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Collections
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(() => onOpenCatalogue('gifts'))}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Gifts &amp; Hampers
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(() => onOpenCatalogue('decorations'))}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Decorations
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(() => onOpenCatalogue('trees'))}
                  className="flex min-h-[44px] items-center border-b border-[#FFF8EB]/10 text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Christmas Trees
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(onOpenCustomizer)}
                  className="mt-2 flex min-h-[44px] items-center justify-center rounded-full text-[12px] font-semibold tracking-[0.12em] uppercase"
                  style={{
                    backgroundColor: 'var(--theme-accent)',
                    color: 'var(--theme-on-accent)',
                  }}
                >
                  Design Your Own Tree
                </button>
                <button
                  type="button"
                  onClick={() => handleLinkClick(() => onOpenCatalogue('ornaments'))}
                  className="flex min-h-[44px] items-center text-left font-serif text-2xl text-[#FFF8EB]/90 hover:text-[#D5B46A]"
                >
                  Ornaments &amp; Lights
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
