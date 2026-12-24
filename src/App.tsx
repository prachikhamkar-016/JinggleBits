import { useCallback, useEffect, useState } from 'react';
import { ApproachSection } from './components/ApproachSection';
import { CartDrawer, WishlistDrawer } from './components/CartWishlistDrawers';
import { CatalogueScene } from './components/CatalogueScene';
import { CinematicHero } from './components/CinematicHero';
import { MarketPreview } from './components/MarketPreview';
import { Navbar } from './components/Navbar';
import { NicheShowroom } from './components/NicheShowroom';
import { ShowroomScene } from './components/ShowroomScene';
import { StoreEntranceScene } from './components/StoreEntranceScene';
import { StoryAndFooter } from './components/StoryAndFooter';
import { TreeCustomizerScene } from './components/TreeCustomizerScene';
import {
  CATALOG_PRODUCTS,
  type CartItem,
  type CatalogCategoryId,
  type CatalogProduct,
  type NicheProduct,
  type SceneId,
} from './data/catalogPreview';
import {
  BARE_TREE_IMAGE,
  DEFAULT_TREE_CONFIG,
  buildCustomTreeSummary,
  generateSurpriseDesign,
  getLightingTheme,
  type TreeConfiguration,
} from './data/treeCustomizerData';
import { winterSound } from './utils/ambientSound';

const CART_STORAGE_KEY = 'santora_cart_v1';
const WISHLIST_STORAGE_KEY = 'santora_wishlist_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [scene, setScene] = useState<SceneId>('wonderland');
  const [activeCategory, setActiveCategory] = useState<CatalogCategoryId>('all');
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    const stored = loadStoredJson<CartItem[]>(CART_STORAGE_KEY, []);
    // Normalize any legacy USD items to current unified INR catalog prices
    return stored.map((item) => {
      if (item.currency !== 'USD') return { ...item, currency: 'INR' };
      const match = CATALOG_PRODUCTS.find((p) => p.id === item.productId);
      return match
        ? { ...item, price: match.price, currency: 'INR' }
        : { ...item, price: Math.round(item.price * 20), currency: 'INR' };
    });
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    typeof window === 'undefined'
      ? []
      : loadStoredJson<string[]>(WISHLIST_STORAGE_KEY, [])
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [enteringStore, setEnteringStore] = useState(false);
  const [treeConfig, setTreeConfig] = useState<TreeConfiguration>(DEFAULT_TREE_CONFIG);

  // Sync dynamic lighting studio palette to global CSS custom properties
  useEffect(() => {
    const theme = getLightingTheme(treeConfig.lighting);
    const root = document.documentElement.style;
    root.setProperty('--theme-accent', theme.accent);
    root.setProperty('--theme-highlight', theme.highlight);
    root.setProperty('--theme-glow', theme.glow);
    root.setProperty('--theme-glow-strong', theme.glowStrong);
    root.setProperty('--theme-background', theme.background);
    root.setProperty('--theme-surface', theme.surface);
    root.setProperty('--theme-on-accent', theme.onAccent);
  }, [treeConfig.lighting]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [wishlistIds]);

  useEffect(() => {
    return () => {
      winterSound.dispose();
    };
  }, []);

  const scrollTopInstant = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  const handleToggleSound = useCallback(async () => {
    const active = await winterSound.toggle(!soundEnabled);
    setSoundEnabled(active);
  }, [soundEnabled]);

  // Connect landing CTA directly to Scene 1 & 2 (Exterior Storefront + 3D Door Walk-Through)
  const handleEnterStorefront = useCallback(() => {
    setEnteringStore(true);
    winterSound.playTransitionSwell();
    window.setTimeout(() => {
      setScene('entrance');
      setEnteringStore(false);
      scrollTopInstant();
    }, 340);
  }, [scrollTopInstant]);

  // After walking through the 3D storefront doors, reveal the Part 3 Five-Niche Showroom!
  const handleEnteredNicheShowroom = useCallback(() => {
    setScene('niche');
    scrollTopInstant();
  }, [scrollTopInstant]);

  const handleOpenGrandShowroom = useCallback(() => {
    setScene('showroom');
    scrollTopInstant();
  }, [scrollTopInstant]);

  const handleOpenCatalogue = useCallback(
    (category: CatalogCategoryId = 'all') => {
      setActiveCategory(category);
      setScene('catalogue');
      scrollTopInstant();
    },
    [scrollTopInstant]
  );

  const handleOpenCustomizer = useCallback(() => {
    setScene('customizer');
    scrollTopInstant();
  }, [scrollTopInstant]);

  const handleNavigateHome = useCallback(() => {
    setScene('wonderland');
    scrollTopInstant();
  }, [scrollTopInstant]);

  const handleNavigateDiscover = useCallback(() => {
    if (scene !== 'wonderland') {
      setScene('wonderland');
      window.setTimeout(() => scrollToSection('discover'), 80);
    } else {
      scrollToSection('discover');
    }
  }, [scene, scrollToSection]);

  const handleNavigateStory = useCallback(() => {
    if (scene !== 'wonderland') {
      setScene('wonderland');
      window.setTimeout(() => scrollToSection('story'), 80);
    } else {
      scrollToSection('story');
    }
  }, [scene, scrollToSection]);

  // Add Part 2 catalogue product to cart
  const handleAddToCart = useCallback((product: CatalogProduct, variantId: string) => {
    const variant =
      product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const unitPrice = product.price + (variant.priceDelta ?? 0);

    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variant.id
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          name: product.name,
          price: unitPrice,
          currency: 'INR',
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }, []);

  // Add Part 3 five-niche product to cart (INR currency, increments qty on duplicates)
  const handleAddNicheToBag = useCallback((product: NicheProduct) => {
    const variantId = 'standard';
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId,
          variantLabel: product.colour,
          name: product.fullName,
          price: product.price,
          currency: 'INR',
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }, []);

  // Add Part 5 customized Christmas tree to shared cart (keeps separate configs distinct)
  const handleAddCustomTreeToBag = useCallback(
    (config: TreeConfiguration, totalPrice: number) => {
      const summary = buildCustomTreeSummary(config);
      const productId = 'custom-christmas-tree';
      setCartItems((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.productId === productId && item.variantId === summary.variantId
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [
          ...prev,
          {
            productId,
            variantId: summary.variantId,
            variantLabel: summary.variantLabel,
            name: 'Custom Christmas Tree',
            price: totalPrice,
            currency: 'INR',
            image: BARE_TREE_IMAGE.src,
            quantity: 1,
            customDetails: summary.details,
          },
        ];
      });
    },
    []
  );

  const handleUpdateCartQty = useCallback(
    (productId: string, variantId: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveCartItem = useCallback((productId: string, variantId: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleToggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleMoveWishlistToCart = useCallback(
    (product: CatalogProduct) => {
      handleAddToCart(product, product.variants[0].id);
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      setWishlistOpen(false);
      setCartOpen(true);
    },
    [handleAddToCart]
  );

  const handleMoveNicheWishlistToCart = useCallback(
    (product: NicheProduct) => {
      handleAddNicheToBag(product);
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      setWishlistOpen(false);
      setCartOpen(true);
    },
    [handleAddNicheToBag]
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const activeLightingTheme = getLightingTheme(treeConfig.lighting);

  return (
    <div
      className="min-h-screen text-[#FFF8EB] transition-colors duration-700"
      style={{ backgroundColor: 'var(--theme-background)' }}
    >
      {/* Subtle site-wide ambient lighting mood wash when customized */}
      {treeConfig.lightsOn && treeConfig.lighting !== 'warm-white' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-700"
          style={{
            background:
              treeConfig.lighting === 'rainbow'
                ? 'radial-gradient(65% 45% at 85% 12%, rgba(246,200,110,0.08) 0%, transparent 65%), radial-gradient(55% 45% at 15% 88%, rgba(168,124,224,0.09) 0%, transparent 65%)'
                : `radial-gradient(70% 50% at 82% 10%, ${activeLightingTheme.glow} 0%, transparent 68%)`,
            opacity: 0.42,
          }}
        />
      )}

      {/* Hide global navbar inside Part 3 niche showroom since it has its own floating pill chrome */}
      {scene !== 'niche' && (
        <Navbar
          currentScene={scene}
          activeCategory={activeCategory}
          soundEnabled={soundEnabled}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onToggleSound={handleToggleSound}
          onNavigateHome={handleNavigateHome}
          onNavigateDiscover={handleNavigateDiscover}
          onNavigateStory={handleNavigateStory}
          onEnterShop={handleEnterStorefront}
          onOpenShowroom={handleEnteredNicheShowroom}
          onOpenCatalogue={handleOpenCatalogue}
          onOpenCustomizer={handleOpenCustomizer}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
        />
      )}

      <main
        className={`transition-opacity duration-300 ${
          enteringStore ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {scene === 'wonderland' && (
          <>
            <CinematicHero
              onEnterMarket={handleEnterStorefront}
              onExploreMagic={handleNavigateDiscover}
              isTransitioning={enteringStore}
            />
            <ApproachSection onEnterMarket={handleEnterStorefront} />
            <MarketPreview onReturnToWonderland={() => scrollToSection('wonderland')} />
            <StoryAndFooter
              onNavigateHome={() => scrollToSection('wonderland')}
              onNavigateDiscover={handleNavigateDiscover}
              onEnterMarket={handleEnterStorefront}
            />
          </>
        )}

        {scene === 'entrance' && (
          <StoreEntranceScene
            onEnteredShowroom={handleEnteredNicheShowroom}
            onBackToWonderland={handleNavigateHome}
          />
        )}

        {scene === 'niche' && (
          <NicheShowroom
            cartCount={cartCount}
            wishlistIds={wishlistIds}
            onAddToBag={handleAddNicheToBag}
            onToggleWishlist={handleToggleWishlist}
            onOpenCart={() => setCartOpen(true)}
            onOpenWishlist={() => setWishlistOpen(true)}
            onNavigateHome={handleNavigateHome}
            onOpenFullCatalogue={handleOpenCatalogue}
          />
        )}

        {scene === 'showroom' && (
          <ShowroomScene
            onAddToCart={handleAddToCart}
            onExploreCatalogue={handleOpenCatalogue}
            onReplayEntrance={handleEnterStorefront}
          />
        )}

        {scene === 'catalogue' && (
          <>
            <CatalogueScene
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={handleAddToCart}
              onBackToShowroom={handleEnteredNicheShowroom}
              onOpenCustomizer={handleOpenCustomizer}
            />
            <StoryAndFooter
              onNavigateHome={handleNavigateHome}
              onNavigateDiscover={handleNavigateDiscover}
              onEnterMarket={handleOpenGrandShowroom}
            />
          </>
        )}

        {scene === 'customizer' && (
          <TreeCustomizerScene
            config={treeConfig}
            onUpdateConfig={setTreeConfig}
            onSurpriseMe={() => setTreeConfig((prev) => generateSurpriseDesign(prev))}
            onResetDesign={() => setTreeConfig(DEFAULT_TREE_CONFIG)}
            onAddCustomTreeToBag={handleAddCustomTreeToBag}
            onBackToCatalogue={() => handleOpenCatalogue('all')}
          />
        )}
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onBrowseCatalogue={() => handleOpenCatalogue('all')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={handleMoveWishlistToCart}
        onMoveNicheToCart={handleMoveNicheWishlistToCart}
      />
    </div>
  );
}
