import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import { formatINR, formatPV } from '../utils/pricing';
import { buildSingleProductMessage, openWhatsAppOrder } from '../utils/whatsapp';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
    triggerCartPulse,
    customer,
    showToast,
  } = useStore();

  const { shouldRender, isExiting } = useAnimatedPresence(wishlistOpen, 230);

  if (!shouldRender) return null;

  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<ReturnType<typeof getProductById>> => Boolean(p));

  const moveToCart = (id: string) => {
    addToCart(id, 1);
    triggerCartPulse();
    setWishlistOpen(false);
    window.setTimeout(() => setCartOpen(true), 240);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div
        className={`${isExiting ? 'backdrop-exit' : 'backdrop-enter'} fixed inset-0 bg-forest-950/50 backdrop-blur-[2px]`}
        onClick={() => setWishlistOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`${isExiting ? 'drawer-exit-right' : 'drawer-enter-right'} relative z-10 flex h-full w-full max-w-[420px] flex-col bg-white shadow-[-16px_0_48px_rgba(6,33,18,0.22)]`}
      >
        <div className="flex items-center justify-between border-b border-border-sage px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="size-5 text-[#C0305B]" />
            <h2 id="wishlist-drawer-title" className="font-display text-[20px] font-semibold text-forest-900">
              Wishlist
            </h2>
            <span className="rounded-full bg-forest-50 px-2 py-0.5 text-[12px] font-bold text-forest-900 tabular-nums">
              {products.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink-900 hover:bg-forest-50"
          >
            <X className="size-5" />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-900">
              <Heart className="size-8" strokeWidth={1.6} />
            </div>
            <h3 className="mt-5 font-display text-[21px] font-semibold text-forest-900">
              No saved products yet
            </h3>
            <p className="mt-2 max-w-[28ch] text-[14px] leading-[1.6] text-ink-600">
              Tap the heart icon on any product to keep it handy for your next WhatsApp order.
            </p>
            <button
              type="button"
              onClick={() => setWishlistOpen(false)}
              className="btn-sheen mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-forest-900 px-6 text-[14px] font-semibold text-white hover:bg-forest-800"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-border-sage">
              {products.map((product) => (
                <li key={product.id} className="flex gap-3.5 py-4 first:pt-0">
                  <div className="size-[72px] shrink-0 overflow-hidden rounded-xl border border-border-sage bg-white p-1">
                    <img
                      src={product.image}
                      alt={product.name}
                      width={72}
                      height={72}
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-[13.5px] font-bold text-ink-900">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="shrink-0 rounded-lg p-1 text-ink-400 hover:bg-forest-50 hover:text-[#B42318]"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[12.5px] tabular-nums">
                      <span className="font-bold text-forest-900">{formatINR(product.dp)}</span>
                      <span className="text-ink-400 line-through">{formatINR(product.mrp)}</span>
                      <span className="text-gold-700">PV: {formatPV(product.pv)}</span>
                    </div>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => moveToCart(product.id)}
                        className="btn-sheen inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest-900 px-2.5 text-[12px] font-semibold text-white hover:bg-forest-800"
                      >
                        <ShoppingCart className="size-3.5" />
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          openWhatsAppOrder(buildSingleProductMessage(product, 1, customer));
                          showToast(`Opening WhatsApp for ${product.name}`, 'info');
                        }}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-[#1E7E45]/35 bg-[#EFFAF3] px-2.5 text-[12px] font-semibold text-[#115E31] hover:bg-[#E1F4E8]"
                      >
                        <WhatsAppIcon className="size-3.5" />
                        Order Now
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
