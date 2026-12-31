import { Check, Heart, Minus, Plus, Share2, ShoppingCart, Star } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/product';
import { flyProductToCart } from '../utils/flyToCart';
import { formatINR, formatPV, getDiscountPercent } from '../utils/pricing';
import { buildSingleProductMessage, copyToClipboard, openWhatsAppOrder } from '../utils/whatsapp';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

interface ProductCardProps {
  product: Product;
}

const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];

export function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    updateCartQty,
    getCartQty,
    toggleWishlist,
    isWishlisted,
    customer,
    setSelectedProduct,
    triggerCartPulse,
    showToast,
  } = useStore();

  const imgRef = useRef<HTMLImageElement | null>(null);
  const [justAdded, setJustAdded] = useState(false);
  const [heartBurstId, setHeartBurstId] = useState(0);

  const qtyInCart = getCartQty(product.id);
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.mrp, product.dp);

  const handleAdd = () => {
    addToCart(product.id, 1);
    setJustAdded(true);
    flyProductToCart({
      imageSrc: product.image,
      sourceEl: imgRef.current,
      onArrive: triggerCartPulse,
    });
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  const handleIncrement = () => {
    updateCartQty(product.id, qtyInCart + 1);
    flyProductToCart({
      imageSrc: product.image,
      sourceEl: imgRef.current,
      onArrive: triggerCartPulse,
    });
  };

  const handleWishlistClick = () => {
    const willSave = !saved;
    toggleWishlist(product.id);
    if (willSave) {
      setHeartBurstId((n) => n + 1);
    }
  };

  const handleOrderNow = () => {
    const message = buildSingleProductMessage(product, qtyInCart > 0 ? qtyInCart : 1, customer);
    openWhatsAppOrder(message);
    showToast(`Opening WhatsApp for ${product.name}`, 'info');
  };

  const handleShare = async () => {
    const text = `${product.name} (${product.packSize}) — DP ${formatINR(product.dp)} (MRP ${formatINR(product.mrp)}) | PV: ${formatPV(product.pv)} | Aadya Wealth Wellness`;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, text });
        return;
      } catch {
        // user cancelled or unavailable, fall through to copy
      }
    }
    const ok = await copyToClipboard(text);
    if (ok) showToast(`Copied ${product.name} details`);
  };

  const filledStars = Math.round(product.rating);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border-sage bg-white p-3 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-forest-700/35 hover:shadow-[0_14px_28px_-20px_rgba(13,59,34,0.3)] sm:p-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          aria-label={`View details for ${product.name}`}
          className="block size-full overflow-hidden rounded-xl bg-white"
        >
          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            loading="lazy"
            className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.035]"
          />
        </button>

        {discount > 0 && (
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-forest-900 px-2 py-0.5 text-[10.5px] font-bold tracking-wide text-white tabular-nums sm:text-[11px]">
            {discount}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlistClick}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-2 top-2 inline-flex size-9 items-center justify-center rounded-full border bg-white shadow-[0_3px_10px_rgba(13,59,34,0.12)] transition-[transform,color,border-color] duration-150 active:scale-90 ${
            saved
              ? 'border-[#E6B8C5] text-[#C0305B]'
              : 'border-border-sage text-ink-600 hover:border-forest-700/30 hover:text-forest-900'
          }`}
        >
          {heartBurstId > 0 && (
            <span key={heartBurstId} aria-hidden="true" className="pointer-events-none absolute inset-0">
              {SPARK_ANGLES.map((angle) => (
                <span
                  key={angle}
                  className="heart-spark"
                  style={{ '--spark-angle': `${angle}deg` } as CSSProperties}
                />
              ))}
            </span>
          )}
          <Heart
            key={saved ? `saved-${heartBurstId}` : 'idle'}
            className={`size-[17px] ${saved && heartBurstId > 0 ? 'heart-pop' : ''}`}
            strokeWidth={1.9}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="text-left"
        >
          <h3 className="line-clamp-2 min-h-[2.6em] text-[14px] font-bold uppercase leading-[1.3] tracking-[0.015em] text-ink-900 transition-colors group-hover:text-forest-900 sm:text-[15px]">
            {product.name}
          </h3>
        </button>

        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`size-3.5 ${n <= filledStars ? 'text-gold-500' : 'text-[#DCE1DC]'}`}
                fill="currentColor"
                strokeWidth={0}
              />
            ))}
          </div>
          <span className="text-[12px] font-semibold text-ink-600 tabular-nums">
            {product.rating.toFixed(1)}/5
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[12.5px] text-ink-400 line-through tabular-nums sm:text-[13px]">
            MRP&nbsp;{formatINR(product.mrp)}
          </span>
          <span className="text-[18px] font-extrabold tracking-tight text-forest-900 tabular-nums sm:text-[20px]">
            DP&nbsp;{formatINR(product.dp)}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-md border border-gold-200 bg-gold-100 px-2 py-0.5 text-[11.5px] font-bold text-gold-700 tabular-nums">
            PV:&nbsp;{formatPV(product.pv)}
          </span>
          <span className="truncate text-[11.5px] font-medium text-ink-400">
            {product.packSize}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-b border-border-sage/70 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-forest-700">
            <span className="size-1.5 rounded-full bg-[#1C8A4B]" aria-hidden="true" />
            {product.inStock ? 'In stock' : 'Out of stock'}
          </span>
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${product.name}`}
            className="inline-flex size-7 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-forest-50 hover:text-forest-900"
          >
            <Share2 className="size-[15px]" strokeWidth={1.9} />
          </button>
        </div>

        <div className="mt-auto flex flex-col gap-2 pt-3">
          {qtyInCart > 0 ? (
            <div className="stepper-enter flex h-10 items-center justify-between overflow-hidden rounded-xl border border-forest-900 bg-forest-50">
              <button
                type="button"
                onClick={() => updateCartQty(product.id, qtyInCart - 1)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="inline-flex h-full w-10 items-center justify-center text-forest-900 transition-colors hover:bg-forest-100 active:scale-95"
              >
                <Minus className="size-4" strokeWidth={2.2} />
              </button>
              <span className="text-[13px] font-bold text-forest-900 tabular-nums">
                {qtyInCart} in Cart
              </span>
              <button
                type="button"
                onClick={handleIncrement}
                aria-label={`Increase quantity of ${product.name}`}
                className="inline-flex h-full w-10 items-center justify-center text-forest-900 transition-colors hover:bg-forest-100 active:scale-95"
              >
                <Plus className="size-4" strokeWidth={2.2} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="btn-sheen inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-3 text-[13px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-800 active:scale-[0.98] sm:text-[13.5px]"
            >
              {justAdded ? (
                <>
                  <Check className="size-4" strokeWidth={2.4} />
                  Added
                </>
              ) : (
                <>
                  Add to Cart
                  <ShoppingCart className="size-[15px]" strokeWidth={2} />
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleOrderNow}
            className="btn-sheen inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[#1E7E45]/35 bg-[#F2FAF5] px-3 text-[13px] font-semibold text-[#115E31] transition-[background-color,border-color,transform] duration-150 hover:border-[#1E7E45] hover:bg-[#E5F5EB] active:scale-[0.98] sm:text-[13.5px]"
          >
            <WhatsAppIcon className="size-[16px]" />
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setSelectedProduct(product)}
            className="py-0.5 text-center text-[12px] font-semibold text-ink-600 transition-colors hover:text-forest-900"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
