import { Check, Heart, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import type { Product } from '../types/product';
import { flyProductToCart } from '../utils/flyToCart';
import { formatINR, formatPV, getDiscountPercent } from '../utils/pricing';
import { buildSingleProductMessage, openWhatsAppOrder } from '../utils/whatsapp';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function ProductModal() {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    customer,
    triggerCartPulse,
    showToast,
  } = useStore();

  const imgRef = useRef<HTMLImageElement | null>(null);
  const lastProductRef = useRef<Product | null>(null);
  if (selectedProduct) lastProductRef.current = selectedProduct;

  const { shouldRender, isExiting } = useAnimatedPresence(Boolean(selectedProduct), 200);
  const product = selectedProduct ?? lastProductRef.current;

  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [selectedProduct?.id]);

  if (!shouldRender || !product) return null;

  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.mrp, product.dp);
  const savingsEach = Math.max(0, product.mrp - product.dp);
  const lineTotal = product.dp * qty;

  const handleAddAndFly = () => {
    addToCart(product.id, qty);
    flyProductToCart({
      imageSrc: product.image,
      sourceEl: imgRef.current,
      onArrive: triggerCartPulse,
    });
    setSelectedProduct(null);
  };

  const handleOrderNow = () => {
    const message = buildSingleProductMessage(product, qty, customer);
    openWhatsAppOrder(message);
    showToast(`Opening WhatsApp for ${product.name}`, 'info');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className={`${isExiting ? 'backdrop-exit' : 'backdrop-enter'} fixed inset-0 bg-forest-950/55 backdrop-blur-[2px]`}
        onClick={() => setSelectedProduct(null)}
        aria-hidden="true"
      />

      <div
        className={`${isExiting ? 'modal-exit' : 'modal-enter'} relative z-10 flex max-h-[92svh] w-full max-w-[880px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_24px_60px_rgba(6,33,18,0.3)] sm:rounded-3xl md:grid md:grid-cols-12`}
      >
        <button
          type="button"
          onClick={() => setSelectedProduct(null)}
          aria-label="Close product details"
          className="absolute right-3.5 top-3.5 z-20 inline-flex size-9 items-center justify-center rounded-full border border-border-sage bg-white text-ink-900 shadow-sm transition-colors hover:bg-forest-50"
        >
          <X className="size-4" />
        </button>

        <div className="relative bg-white p-6 md:col-span-5 md:flex md:items-center md:justify-center md:border-r md:border-border-sage md:p-8">
          <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-2xl bg-white">
            <img
              ref={imgRef}
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              className="size-full object-contain"
            />
            {discount > 0 && (
              <span className="absolute left-2 top-2 rounded-full bg-forest-900 px-2.5 py-1 text-[11px] font-bold text-white tabular-nums">
                {discount}% OFF
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto p-5 sm:p-7 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2 pr-9">
            <span className="rounded-md bg-forest-50 px-2.5 py-1 text-[11.5px] font-semibold text-forest-900">
              {product.category}
            </span>
            <span className="rounded-md border border-gold-200 bg-gold-100 px-2.5 py-1 text-[11.5px] font-bold text-gold-700 tabular-nums">
              PV: {formatPV(product.pv)}
            </span>
            <span className="text-[12px] font-medium text-ink-400">
              {product.packSize}
            </span>
          </div>

          <h2
            id="product-modal-title"
            className="mt-3 font-display text-[24px] font-semibold leading-tight text-forest-900 sm:text-[26px]"
          >
            {product.name}
          </h2>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`size-4 ${n <= Math.round(product.rating) ? 'text-gold-500' : 'text-[#DCE1DC]'}`}
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </div>
            <span className="text-[13px] font-semibold text-ink-600 tabular-nums">
              {product.rating.toFixed(1)}/5
            </span>
            <span className="inline-flex items-center gap-1.5 pl-2 text-[12.5px] font-semibold text-forest-700">
              <span className="size-1.5 rounded-full bg-[#1C8A4B]" />
              In stock
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-baseline gap-3 border-y border-border-sage py-3.5">
            <span className="text-[15px] text-ink-400 line-through tabular-nums">
              MRP {formatINR(product.mrp)}
            </span>
            <span className="text-[26px] font-extrabold tracking-tight text-forest-900 tabular-nums">
              DP {formatINR(product.dp)}
            </span>
            {savingsEach > 0 && (
              <span className="rounded-full bg-[#E8F5ED] px-2.5 py-0.5 text-[12px] font-bold text-[#146536] tabular-nums">
                Save {formatINR(savingsEach)}
              </span>
            )}
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.68] text-ink-600">
            {product.summary}
          </p>

          <ul className="mt-4 flex flex-col gap-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-[13.5px] text-ink-900">
                <Check className="mt-0.5 size-4 shrink-0 text-forest-700" strokeWidth={2.3} />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 rounded-xl bg-forest-50/80 p-3.5 text-[13.5px] leading-[1.6] text-ink-900">
            <span className="font-bold text-forest-900">Suggested Use: </span>
            {product.usage}
          </div>

          <div className="mt-6 flex flex-col gap-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 items-center overflow-hidden rounded-xl border border-border-sage bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-full w-10 items-center justify-center text-ink-900 hover:bg-forest-50"
                >
                  <Minus className="size-4" />
                </button>
                <span className="min-w-[40px] text-center text-[15px] font-bold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-full w-10 items-center justify-center text-ink-900 hover:bg-forest-50"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <div className="text-right">
                <p className="text-[11.5px] font-medium text-ink-400">Subtotal</p>
                <p className="text-[19px] font-extrabold text-forest-900 tabular-nums">
                  {formatINR(lineTotal)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  saved
                    ? 'border-[#E6B8C5] bg-[#FDF2F5] text-[#C0305B]'
                    : 'border-border-sage text-ink-600 hover:border-forest-700/35 hover:text-forest-900'
                }`}
              >
                <Heart className="size-5" fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddAndFly}
                className="btn-sheen inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-forest-900 px-4 text-[14.5px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-800 active:scale-[0.98]"
              >
                <ShoppingCart className="size-[17px]" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleOrderNow}
                className="btn-sheen inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#1E7E45]/40 bg-[#EFFAF3] px-4 text-[14.5px] font-semibold text-[#115E31] transition-[background-color,border-color,transform] duration-150 hover:border-[#1E7E45] hover:bg-[#E1F4E8] active:scale-[0.98]"
              >
                <WhatsAppIcon className="size-[18px]" />
                Order Now on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
