import { Heart, Home, Menu, ShoppingCart, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const { cartCount, cartPulseTick, wishlist, setCartOpen, setWishlistOpen, setMenuOpen } = useStore();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-sage bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="grid h-[62px] grid-cols-5 items-center">
        <a
          href="#top"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-forest-900"
        >
          <Home className="size-[19px]" strokeWidth={1.85} />
          <span>Home</span>
        </a>

        <a
          href="#catalog"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-600 transition-colors hover:text-forest-900"
        >
          <Store className="size-[19px]" strokeWidth={1.85} />
          <span>Products</span>
        </a>

        <button
          key={cartPulseTick}
          type="button"
          data-cart-target="mobile"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart (${cartCount} items)`}
          className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-600 transition-colors hover:text-forest-900 ${
            cartPulseTick > 0 ? 'cart-catch-pop' : ''
          }`}
        >
          <span className="relative">
            {cartPulseTick > 0 && (
              <span
                aria-hidden="true"
                className="cart-arrival-ring pointer-events-none absolute -inset-1.5 rounded-full border-2 border-gold-500"
              />
            )}
            <ShoppingCart className="size-[19px] text-gold-700" strokeWidth={1.9} />
            {cartCount > 0 && (
              <span
                className={`absolute -right-2.5 -top-1.5 flex min-w-[16px] items-center justify-center rounded-full bg-forest-900 px-1 text-[9.5px] font-bold leading-[16px] text-white tabular-nums ${
                  cartPulseTick > 0 ? 'cart-badge-pop' : ''
                }`}
              >
                {cartCount}
              </span>
            )}
          </span>
          <span>Cart</span>
        </button>

        <button
          type="button"
          onClick={() => setWishlistOpen(true)}
          aria-label={`Open wishlist (${wishlist.length} saved)`}
          className="relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-600 transition-colors hover:text-forest-900"
        >
          <span className="relative">
            <Heart className="size-[19px] text-[#C0305B]" strokeWidth={1.85} />
            {wishlist.length > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex min-w-[16px] items-center justify-center rounded-full bg-gold-600 px-1 text-[9.5px] font-bold leading-[16px] text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </span>
          <span>Wishlist</span>
        </button>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-ink-600 transition-colors hover:text-forest-900"
        >
          <Menu className="size-[19px]" strokeWidth={1.85} />
          <span>Menu</span>
        </button>
      </div>
    </nav>
  );
}
