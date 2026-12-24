import { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  NICHE_PRODUCTS,
  formatCartPrice,
  type CartItem,
  type CatalogProduct,
  type NicheProduct,
} from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onBrowseCatalogue: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseCatalogue,
}: CartDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  useEffect(() => {
    if (!open) {
      setOrderConfirmed(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const hasInr = items.some((i) => (i.currency ?? 'INR') === 'INR');
  const subtotalInr = items
    .filter((i) => (i.currency ?? 'INR') === 'INR')
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotalUsd = items
    .filter((i) => i.currency === 'USD')
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotalInr >= 1999 || subtotalUsd >= 250;

  const handleCheckout = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={onClose}
        className="absolute inset-0 bg-[#0F1419]/65 backdrop-blur-[2px]"
      />

      <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF8EB] text-[#252525] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#252525]/12 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#252525]">Shopping Bag</h2>
            <p className="text-[12px] text-[#252525]/58 tabular-nums">
              {items.reduce((s, i) => s + i.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#252525]/18 text-[#252525] hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderConfirmed ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#164B35] text-[#FFF8EB]">
                <Check className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-3xl font-light text-[#252525]">
                Order Reserved
              </h3>
              <p className="mt-2 max-w-xs text-[14px] font-light leading-relaxed text-[#252525]/72">
                Thank you for visiting Santora. Your winter pieces are prepared with
                complimentary cotton wrapping and wax seal.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalogue();
                }}
                className="mt-7 rounded-full bg-[#164B35] px-7 py-3 text-[12px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase hover:bg-[#8F1D2C]"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="h-9 w-9 stroke-[1.25] text-[#252525]/35"
                aria-hidden="true"
              />
              <p className="mt-4 font-serif text-2xl font-light text-[#252525]">
                Your bag is empty
              </p>
              <p className="mt-1.5 text-[13px] font-light text-[#252525]/62">
                Explore the Christmas Market to gather seasonal pieces.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalogue();
                }}
                className="mt-6 rounded-full bg-[#164B35] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] text-[#FFF8EB] uppercase hover:bg-[#8F1D2C]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#252525]/10">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#EDE6D8]">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      fallbackTone="light"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-[18px] leading-tight text-[#252525]">
                          {item.name}
                        </h3>
                        <p className="text-[12px] text-[#252525]/58">{item.variantLabel}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#252525]/40 hover:text-[#8F1D2C]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#252525]/18">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#252525]/70 hover:text-[#252525]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-[12px] font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#252525]/70 hover:text-[#252525]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-[14px] font-medium text-[#252525] tabular-nums">
                        {formatCartPrice(item.price * item.quantity, item.currency ?? 'INR')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderConfirmed && (
          <div className="border-t border-[#252525]/12 bg-white/55 px-6 py-5">
            <p className="text-[12px] text-[#164B35]">
              {qualifiesFreeShipping
                ? 'Complimentary winter courier delivery included.'
                : hasInr
                  ? `Add ${formatCartPrice(1999 - subtotalInr, 'INR')} more for complimentary winter delivery.`
                  : `Add ${formatCartPrice(250 - subtotalUsd, 'USD')} more for complimentary winter delivery.`}
            </p>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-[14px] text-[#252525]/72">Subtotal</span>
              <div className="text-right font-serif text-2xl font-medium text-[#252525] tabular-nums">
                {subtotalInr > 0 && <span>{formatCartPrice(subtotalInr, 'INR')}</span>}
                {subtotalInr > 0 && subtotalUsd > 0 && (
                  <span className="mx-1.5 text-sm text-[#252525]/45">+</span>
                )}
                {subtotalUsd > 0 && <span>{formatCartPrice(subtotalUsd, 'USD')}</span>}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#164B35] px-6 text-[12px] font-medium tracking-[0.14em] text-[#FFF8EB] uppercase transition-colors hover:bg-[#8F1D2C]"
            >
              Reserve Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onMoveToCart: (product: CatalogProduct) => void;
  onMoveNicheToCart: (product: NicheProduct) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
  onMoveNicheToCart,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const savedNiche = NICHE_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const savedCatalog = CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const totalSaved = savedNiche.length + savedCatalog.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Wishlist"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <button
        type="button"
        aria-label="Close wishlist"
        onClick={onClose}
        className="absolute inset-0 bg-[#0F1419]/65 backdrop-blur-[2px]"
      />

      <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF8EB] text-[#252525] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#252525]/12 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#252525]">Wishlist</h2>
            <p className="text-[12px] text-[#252525]/58 tabular-nums">
              {totalSaved} saved {totalSaved === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#252525]/18 text-[#252525] hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {totalSaved === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl font-light text-[#252525]">
                No saved treasures yet
              </p>
              <p className="mt-1.5 text-[13px] font-light text-[#252525]/62">
                Tap the heart icon on any piece to keep it close for later.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#252525]/10">
              {savedNiche.map((product) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#10291F]">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTone="dark"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-[18px] leading-tight text-[#252525]">
                          {product.fullName}
                        </h3>
                        <p className="text-[13px] font-medium text-[#164B35] tabular-nums">
                          {product.priceFormatted}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.fullName} from wishlist`}
                        className="text-[#252525]/40 hover:text-[#8F1D2C]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onMoveNicheToCart(product)}
                      className="mt-2 w-fit border-b border-[#164B35] pb-0.5 text-[11px] font-medium tracking-[0.1em] text-[#164B35] uppercase hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
                    >
                      Add to Bag
                    </button>
                  </div>
                </li>
              ))}
              {savedCatalog.map((product) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-md bg-[#EDE6D8]">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTone="light"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-[18px] leading-tight text-[#252525]">
                          {product.name}
                        </h3>
                        <p className="text-[13px] font-medium text-[#164B35] tabular-nums">
                          ${product.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[#252525]/40 hover:text-[#8F1D2C]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="mt-2 w-fit border-b border-[#164B35] pb-0.5 text-[11px] font-medium tracking-[0.1em] text-[#164B35] uppercase hover:border-[#8F1D2C] hover:text-[#8F1D2C]"
                    >
                      Move to Cart
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
