import { ChevronDown, ChevronUp, Copy, Eye, EyeOff, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { hasConfiguredWhatsApp } from '../config/store';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import { formatINR, formatPV } from '../utils/pricing';
import { buildCartOrderMessage, copyToClipboard, openWhatsAppOrder } from '../utils/whatsapp';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    cartTotals,
    updateCartQty,
    removeFromCart,
    clearCart,
    customer,
    updateCustomer,
    showToast,
  } = useStore();

  const { shouldRender, isExiting } = useAnimatedPresence(cartOpen, 230);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);

  const lines = useMemo(
    () =>
      cart
        .map((item) => {
          const product = getProductById(item.productId);
          return product ? { product, quantity: item.quantity } : null;
        })
        .filter((x): x is { product: NonNullable<ReturnType<typeof getProductById>>; quantity: number } => Boolean(x)),
    [cart]
  );

  const previewMessage = useMemo(
    () => (lines.length > 0 ? buildCartOrderMessage(lines, customer) : ''),
    [lines, customer]
  );

  if (!shouldRender) return null;

  const isConfigured = hasConfiguredWhatsApp();

  const handleOrderCart = () => {
    if (lines.length === 0) return;
    openWhatsAppOrder(previewMessage);
    showToast('Cart order opened in WhatsApp', 'success');
  };

  const handleCopyMessage = async () => {
    if (lines.length === 0) return;
    const ok = await copyToClipboard(previewMessage);
    if (ok) showToast('Order summary copied to clipboard');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className={`${isExiting ? 'backdrop-exit' : 'backdrop-enter'} fixed inset-0 bg-forest-950/50 backdrop-blur-[2px]`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`${isExiting ? 'drawer-exit-right' : 'drawer-enter-right'} relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white shadow-[-16px_0_48px_rgba(6,33,18,0.22)]`}
      >
        <div className="flex items-center justify-between border-b border-border-sage px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-forest-900" />
            <h2 id="cart-drawer-title" className="font-display text-[20px] font-semibold text-forest-900">
              Your Cart
            </h2>
            <span className="rounded-full bg-forest-50 px-2 py-0.5 text-[12px] font-bold text-forest-900 tabular-nums">
              {cartTotals.itemCount}
            </span>
          </div>
          <div className="flex items-center gap-1">
            {lines.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-ink-600 transition-colors hover:bg-forest-50 hover:text-[#B42318]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
              className="inline-flex size-9 items-center justify-center rounded-full text-ink-900 transition-colors hover:bg-forest-50"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-900">
              <ShoppingBag className="size-8" strokeWidth={1.6} />
            </div>
            <h3 className="mt-5 font-display text-[21px] font-semibold text-forest-900">
              Your cart is empty
            </h3>
            <p className="mt-2 max-w-[28ch] text-[14px] leading-[1.6] text-ink-600">
              Add your favorite Aadya Wealth Wellness products to send one combined order on WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="btn-sheen mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-forest-900 px-6 text-[14px] font-semibold text-white transition-colors hover:bg-forest-800"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-border-sage">
                {lines.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-3.5 py-4 first:pt-0">
                    <div className="size-[74px] shrink-0 overflow-hidden rounded-xl border border-border-sage bg-white p-1">
                      <img
                        src={product.image}
                        alt={product.name}
                        width={74}
                        height={74}
                        className="size-full object-contain"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink-900">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="shrink-0 rounded-lg p-1 text-ink-400 transition-colors hover:bg-forest-50 hover:text-[#B42318]"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-600 tabular-nums">
                        <span className="font-semibold text-forest-900">{formatINR(product.dp)}</span>
                        <span className="text-ink-400 line-through">{formatINR(product.mrp)}</span>
                        <span className="text-gold-700">PV: {formatPV(product.pv * quantity)}</span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex h-8 items-center overflow-hidden rounded-lg border border-border-sage bg-white">
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="inline-flex h-full w-8 items-center justify-center text-ink-900 hover:bg-forest-50"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="min-w-[28px] text-center text-[13px] font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(product.id, quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="inline-flex h-full w-8 items-center justify-center text-ink-900 hover:bg-forest-50"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>

                        <span className="text-[14.5px] font-extrabold text-forest-900 tabular-nums">
                          {formatINR(product.dp * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional Customer Delivery Details */}
              <div className="mt-4 border-t border-border-sage pt-4">
                <button
                  type="button"
                  aria-expanded={showDetailsForm}
                  onClick={() => setShowDetailsForm((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl bg-forest-50 px-3.5 py-2.5 text-left text-[13px] font-semibold text-forest-900 transition-colors hover:bg-forest-100"
                >
                  <span>
                    {showDetailsForm ? 'Hide delivery details' : 'Add delivery details (optional)'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold text-gold-700">
                    {customer.name.trim() || customer.address.trim() ? 'Saved' : null}
                    {showDetailsForm ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                  </span>
                </button>

                <div className="accordion-panel" data-open={showDetailsForm}>
                  <div className="accordion-inner">
                    <div className="mt-3 flex flex-col gap-2.5 pb-1">
                      <div>
                        <label htmlFor="cust-name" className="mb-1 block text-[12px] font-semibold text-ink-600">
                          Full Name
                        </label>
                        <input
                          id="cust-name"
                          type="text"
                          autoComplete="name"
                          value={customer.name}
                          onChange={(e) => updateCustomer({ name: e.target.value })}
                          placeholder="Enter your name"
                          className="h-10 w-full rounded-lg border border-border-sage px-3 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-900"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-phone" className="mb-1 block text-[12px] font-semibold text-ink-600">
                          Mobile Number
                        </label>
                        <input
                          id="cust-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={customer.phone}
                          onChange={(e) => updateCustomer({ phone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className="h-10 w-full rounded-lg border border-border-sage px-3 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-900"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-address" className="mb-1 block text-[12px] font-semibold text-ink-600">
                          Delivery Address
                        </label>
                        <textarea
                          id="cust-address"
                          rows={2}
                          autoComplete="street-address"
                          value={customer.address}
                          onChange={(e) => updateCustomer({ address: e.target.value })}
                          placeholder="House / street / landmark"
                          className="w-full rounded-lg border border-border-sage px-3 py-2 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-900"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-city" className="mb-1 block text-[12px] font-semibold text-ink-600">
                          City &amp; Pincode
                        </label>
                        <input
                          id="cust-city"
                          type="text"
                          autoComplete="postal-code"
                          value={customer.cityPincode}
                          onChange={(e) => updateCustomer({ cityPincode: e.target.value })}
                          placeholder="e.g. Lakhimpur Kheri, 262701"
                          className="h-10 w-full rounded-lg border border-border-sage px-3 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-900"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-notes" className="mb-1 block text-[12px] font-semibold text-ink-600">
                          Order Note
                        </label>
                        <input
                          id="cust-notes"
                          type="text"
                          value={customer.notes}
                          onChange={(e) => updateCustomer({ notes: e.target.value })}
                          placeholder="Any preferred delivery time…"
                          className="h-10 w-full rounded-lg border border-border-sage px-3 text-[13.5px] text-ink-900 placeholder:text-ink-400 focus:border-forest-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional WhatsApp Message Preview */}
              <div className="mt-2.5">
                <button
                  type="button"
                  aria-expanded={showMessagePreview}
                  onClick={() => setShowMessagePreview((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[12.5px] font-semibold text-ink-600 transition-colors hover:bg-forest-50 hover:text-forest-900"
                >
                  {showMessagePreview ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                  {showMessagePreview ? 'Hide WhatsApp message preview' : 'Preview WhatsApp message'}
                </button>
                <div className="accordion-panel" data-open={showMessagePreview}>
                  <div className="accordion-inner">
                    <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-border-sage bg-canvas p-3 font-sans text-[12px] leading-[1.55] text-ink-900">
                      {previewMessage}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border-sage bg-canvas px-5 py-4">
              <dl className="flex flex-col gap-1.5 text-[13.5px]">
                <div className="flex justify-between text-ink-600">
                  <dt>Total MRP</dt>
                  <dd className="tabular-nums line-through">{formatINR(cartTotals.mrpTotal)}</dd>
                </div>
                {cartTotals.savings > 0 && (
                  <div className="flex justify-between font-semibold text-[#146536]">
                    <dt>Your Savings</dt>
                    <dd className="tabular-nums">− {formatINR(cartTotals.savings)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-gold-700">
                  <dt>Total PV</dt>
                  <dd className="font-bold tabular-nums">{formatPV(cartTotals.totalPv)}</dd>
                </div>
                <div className="mt-1 flex items-baseline justify-between border-t border-border-sage pt-2.5 text-[16px] font-bold text-forest-900">
                  <dt>Grand Total</dt>
                  <dd className="text-[22px] font-extrabold tabular-nums">
                    {formatINR(cartTotals.grandTotal)}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleOrderCart}
                className="btn-sheen mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-4 text-[15px] font-bold text-white transition-[background-color,transform] duration-150 hover:bg-forest-800 active:scale-[0.98]"
              >
                <WhatsAppIcon className="size-[19px]" />
                Order Cart on WhatsApp
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="mt-2 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-semibold text-ink-600 transition-colors hover:bg-forest-50 hover:text-forest-900"
              >
                <Copy className="size-3.5" />
                Copy Order Summary
              </button>

              {!isConfigured && (
                <p className="mt-2 text-center text-[11.5px] leading-snug text-ink-600">
                  Preview mode: add your WhatsApp number in{' '}
                  <code className="rounded bg-white px-1 py-0.5 text-[11px] font-semibold text-forest-900">
                    src/config/store.ts
                  </code>{' '}
                  to route orders directly to your chat.
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
