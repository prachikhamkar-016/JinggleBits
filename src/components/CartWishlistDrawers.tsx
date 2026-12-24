import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  formatCartPrice,
  type CartItem,
  type CatalogProduct,
  type NicheProduct,
} from '../data/catalogPreview';
import { ResilientImage } from './ResilientImage';

type CartStep = 'bag' | 'checkout' | 'confirmed';

interface CheckoutFormState {
  name: string;
  email: string;
  phone: string;
  address: string;
}

interface CheckoutErrors {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

interface OrderSnapshot {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  totalQuantity: number;
  grandTotal: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onBrowseCatalogue: () => void;
}

function generateOrderNumber(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SNT-2026-${num}`;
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
  const [step, setStep] = useState<CartStep>('bag');
  const [form, setForm] = useState<CheckoutFormState>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [orderSnapshot, setOrderSnapshot] = useState<OrderSnapshot | null>(null);

  useEffect(() => {
    if (!open) {
      if (step === 'confirmed') {
        setStep('bag');
        setOrderSnapshot(null);
      } else if (step === 'checkout' && items.length === 0) {
        setStep('bag');
      }
      setErrors({});
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, step, items.length]);

  if (!open) return null;

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeDelivery = grandTotal >= 1999;

  const validate = (): boolean => {
    const next: CheckoutErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!digits) {
      next.phone = 'Please enter your mobile number.';
    } else if (digits.length < 8) {
      next.phone = 'Please enter a valid mobile number (at least 8 digits).';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please enter your complete delivery address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceDemoOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const snapshot: OrderSnapshot = {
      orderNumber: generateOrderNumber(),
      customerName: form.name.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      items: items.map((item) => ({ ...item })),
      totalQuantity,
      grandTotal,
    };
    setOrderSnapshot(snapshot);
    setStep('confirmed');
    onClearCart();
  };

  const handleResetAndContinue = () => {
    setStep('bag');
    setOrderSnapshot(null);
    setForm({ name: '', email: '', phone: '', address: '' });
    onClose();
    onBrowseCatalogue();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={onClose}
        className="absolute inset-0 bg-[#141713]/68 backdrop-blur-[2px]"
      />

      <div
        className={`animate-drawer-in relative z-10 flex h-full w-full flex-col bg-[#F7F0E5] text-[#141713] shadow-2xl ${
          step === 'checkout' ? 'max-w-lg' : 'max-w-md'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#10291F]/12 bg-[#10291F] px-6 py-5 text-[#F7F0E5]">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F0E5]/25 text-[#F7F0E5] hover:border-[#D6B46A] hover:text-[#D6B46A]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <div>
              <h2 className="font-serif text-2xl font-normal leading-tight text-[#F7F0E5]">
                {step === 'bag'
                  ? 'Shopping Bag'
                  : step === 'checkout'
                    ? 'Demo Checkout'
                    : 'Order Confirmed'}
              </h2>
              <p className="text-[12px] text-[#D6B46A] tabular-nums">
                {step === 'bag'
                  ? `${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'} in your bag`
                  : step === 'checkout'
                    ? 'Prototype preview · No real payment'
                    : orderSnapshot?.orderNumber ?? ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F0E5]/25 text-[#F7F0E5] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && orderSnapshot ? (
            <div className="flex flex-col items-center py-4 text-center">
              {/* Festive SVG illustration */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#10291F] text-[#D6B46A] shadow-lg">
                <svg
                  viewBox="0 0 96 96"
                  className="h-24 w-24"
                  aria-hidden="true"
                >
                  <circle
                    cx="48"
                    cy="48"
                    r="41"
                    fill="none"
                    stroke="#D6B46A"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="33"
                    fill="none"
                    stroke="#D6B46A"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                </svg>
                <Gift className="absolute h-10 w-10 stroke-[1.5] text-[#D6B46A]" aria-hidden="true" />
                <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#851F32] text-[#F7F0E5] ring-2 ring-[#F7F0E5]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-[#851F32] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Simulated Demo Confirmation</span>
              </p>

              <h3 className="mt-2 font-serif text-[32px] font-normal leading-tight text-[#10291F]">
                Your Christmas Surprise is on its Way!
              </h3>

              <p className="mt-2.5 max-w-sm text-[13.5px] leading-relaxed text-[#141713]/72">
                Thank you, <strong className="font-medium text-[#141713]">{orderSnapshot.customerName}</strong>. This is a competition prototype confirmation — no real order or payment has been processed.
              </p>

              {/* Confirmation code */}
              <div className="mt-6 w-full rounded-xl border border-[#D6B46A]/45 bg-white/80 px-5 py-4 text-left">
                <div className="flex items-center justify-between border-b border-[#10291F]/10 pb-3">
                  <span className="text-[11px] font-medium tracking-[0.12em] text-[#141713]/60 uppercase">
                    Order Number
                  </span>
                  <span className="font-serif text-[18px] font-semibold text-[#10291F] tabular-nums">
                    {orderSnapshot.orderNumber}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-[12.5px]">
                  <p className="text-[#141713]/75">
                    <span className="font-medium text-[#141713]">Email:</span>{' '}
                    {orderSnapshot.email}
                  </p>
                  <p className="text-[#141713]/75">
                    <span className="font-medium text-[#141713]">Delivery:</span>{' '}
                    {orderSnapshot.address}
                  </p>
                </div>

                <ul className="mt-4 divide-y divide-[#10291F]/10 border-t border-[#10291F]/10 pt-2">
                  {orderSnapshot.items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="py-2 text-[13px]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="truncate pr-3 text-[#141713]/85">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium text-[#10291F] tabular-nums whitespace-nowrap">
                          {formatCartPrice(item.price * item.quantity, 'INR')}
                        </span>
                      </div>
                      {item.customDetails && item.customDetails.length > 0 && (
                        <p className="mt-0.5 text-[11px] text-[#141713]/58">
                          {item.customDetails.join(' · ')}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-2 flex items-baseline justify-between border-t border-[#10291F]/15 pt-3">
                  <span className="text-[12px] font-medium tracking-[0.1em] text-[#141713]/70 uppercase">
                    Demo Total ({orderSnapshot.totalQuantity}{' '}
                    {orderSnapshot.totalQuantity === 1 ? 'item' : 'items'})
                  </span>
                  <span className="font-serif text-[22px] font-semibold text-[#10291F] tabular-nums">
                    {formatCartPrice(orderSnapshot.grandTotal, 'INR')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndContinue}
                className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#10291F] px-7 text-[12px] font-medium tracking-[0.14em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="demo-checkout-form"
              onSubmit={handlePlaceDemoOrder}
              noValidate
              className="space-y-5"
            >
              <div className="rounded-lg border border-[#D6B46A]/45 bg-[#10291F]/5 px-4 py-3 text-[12.5px] leading-relaxed text-[#10291F]">
                <strong className="font-semibold">Competition Prototype:</strong> Enter sample
                details to preview checkout. No payment is collected and no real shipment is created.
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-[12px] font-medium tracking-[0.06em] text-[#141713]/80 uppercase"
                >
                  Customer Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-lg border border-[#10291F]/22 bg-white px-4 py-2.5 text-[14px] text-[#141713] placeholder:text-[#141713]/40 focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
                />
                {errors.name && (
                  <p className="mt-1 text-[12px] text-[#851F32]">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1.5 block text-[12px] font-medium tracking-[0.06em] text-[#141713]/80 uppercase"
                >
                  Email Address *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="e.g. aarav@example.com"
                  className="w-full rounded-lg border border-[#10291F]/22 bg-white px-4 py-2.5 text-[14px] text-[#141713] placeholder:text-[#141713]/40 focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
                />
                {errors.email && (
                  <p className="mt-1 text-[12px] text-[#851F32]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="mb-1.5 block text-[12px] font-medium tracking-[0.06em] text-[#141713]/80 uppercase"
                >
                  Mobile Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full rounded-lg border border-[#10291F]/22 bg-white px-4 py-2.5 text-[14px] text-[#141713] placeholder:text-[#141713]/40 focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] text-[#851F32]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1.5 block text-[12px] font-medium tracking-[0.06em] text-[#141713]/80 uppercase"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, address: e.target.value }));
                    if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                  }}
                  placeholder="Street, apartment, city, and PIN code"
                  className="w-full resize-none rounded-lg border border-[#10291F]/22 bg-white px-4 py-2.5 text-[14px] text-[#141713] placeholder:text-[#141713]/40 focus:border-[#10291F] focus:outline-none focus:ring-1 focus:ring-[#10291F]"
                />
                {errors.address && (
                  <p className="mt-1 text-[12px] text-[#851F32]">{errors.address}</p>
                )}
              </div>

              {/* Order Summary */}
              <div className="rounded-xl border border-[#10291F]/12 bg-white/80 p-4">
                <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#10291F] uppercase">
                  Order Summary ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
                </h3>
                <ul className="mt-3 divide-y divide-[#10291F]/10 text-[13px]">
                  {items.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <span className="truncate text-[#141713]/82">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium text-[#141713] tabular-nums whitespace-nowrap">
                        {formatCartPrice(item.price * item.quantity, 'INR')}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-[#10291F]/12 pt-3 text-[13px]">
                  <span className="text-[#141713]/70">Festive Wrapping</span>
                  <span className="font-medium text-[#10291F]">Complimentary</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[13px] font-medium text-[#141713]">Final Total</span>
                  <span className="font-serif text-[22px] font-semibold text-[#10291F] tabular-nums">
                    {formatCartPrice(grandTotal, 'INR')}
                  </span>
                </div>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="h-10 w-10 stroke-[1.25] text-[#10291F]/35"
                aria-hidden="true"
              />
              <p className="mt-4 font-serif text-2xl font-normal text-[#141713]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-[24ch] text-[13.5px] text-[#141713]/62">
                Explore Santora to discover festive trees, gifts, and decorations.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCatalogue();
                }}
                className="mt-6 rounded-full bg-[#10291F] px-6 py-2.5 text-[12px] font-medium tracking-[0.12em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#10291F]/12">
              {items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                  <div className="h-22 w-22 shrink-0 overflow-hidden rounded-lg bg-[#EAE1D2]">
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
                        <h3 className="font-serif text-[18px] font-medium leading-tight text-[#141713]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#141713]/60">
                          {item.variantLabel} · {formatCartPrice(item.price, 'INR')} each
                        </p>
                        {item.customDetails && item.customDetails.length > 0 && (
                          <ul className="mt-2 space-y-0.5 border-l-2 border-[#D6B46A]/65 pl-2.5 text-[11px] leading-snug text-[#141713]/72">
                            {item.customDetails.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-md p-1 text-[#141713]/40 transition-colors hover:text-[#851F32]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#10291F]/22 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#141713]/75 hover:text-[#10291F]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-[12.5px] font-semibold text-[#141713] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, item.variantId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-[#141713]/75 hover:text-[#10291F]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-serif text-[17px] font-semibold text-[#10291F] tabular-nums">
                        {formatCartPrice(item.price * item.quantity, 'INR')}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sticky Footer */}
        {step === 'bag' && items.length > 0 && (
          <div className="border-t border-[#10291F]/12 bg-white/85 px-6 py-5">
            <p className="text-[12px] font-medium text-[#10291F]">
              {qualifiesFreeDelivery
                ? 'Complimentary festive gift wrapping included.'
                : `Add ${formatCartPrice(1999 - grandTotal, 'INR')} more for complimentary gift wrapping.`}
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[13px] text-[#141713]/70">
              <span>Total Quantity</span>
              <span className="font-medium text-[#141713] tabular-nums">{totalQuantity}</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between">
              <span className="text-[14px] font-medium text-[#141713]">Grand Total</span>
              <span className="font-serif text-[26px] font-semibold text-[#10291F] tabular-nums">
                {formatCartPrice(grandTotal, 'INR')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#10291F] px-6 text-[12px] font-medium tracking-[0.16em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
            >
              Checkout
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="border-t border-[#10291F]/12 bg-white/85 px-6 py-4">
            <button
              type="submit"
              form="demo-checkout-form"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#851F32] px-6 text-[12px] font-medium tracking-[0.16em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#10291F]"
            >
              Place Demo Order · {formatCartPrice(grandTotal, 'INR')}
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
  onMoveNicheToCart?: (product: NicheProduct) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemoveWishlist,
  onMoveToCart,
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

  // Deduplicated single source of truth — all 5 niche products live inside CATALOG_PRODUCTS
  const savedProducts = CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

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
        className="absolute inset-0 bg-[#141713]/68 backdrop-blur-[2px]"
      />

      <div className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F0E5] text-[#141713] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#10291F]/12 bg-[#10291F] px-6 py-5 text-[#F7F0E5]">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#F7F0E5]">Wishlist</h2>
            <p className="text-[12px] text-[#D6B46A] tabular-nums">
              {savedProducts.length} saved {savedProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F0E5]/25 text-[#F7F0E5] hover:border-[#D6B46A] hover:text-[#D6B46A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-2xl font-normal text-[#141713]">
                No saved treasures yet
              </p>
              <p className="mt-1.5 text-[13.5px] text-[#141713]/62">
                Tap the heart icon on any product to save it here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#10291F]/12">
              {savedProducts.map((product) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EAE1D2]">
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
                        <p className="text-[10.5px] font-medium tracking-[0.08em] text-[#851F32] uppercase">
                          {product.categoryLabel}
                        </p>
                        <h3 className="font-serif text-[18px] font-medium leading-tight text-[#141713]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] font-semibold text-[#10291F] tabular-nums">
                          {formatCartPrice(product.price, 'INR')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[#141713]/40 hover:text-[#851F32]"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onMoveToCart(product)}
                      className="mt-2.5 w-fit rounded-full bg-[#10291F] px-4 py-1.5 text-[11px] font-medium tracking-[0.1em] text-[#F7F0E5] uppercase transition-colors hover:bg-[#851F32]"
                    >
                      Add to Bag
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
