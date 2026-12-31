import { Heart, Search, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { BrandMark } from './BrandMark';
import { ScrollProgressBar } from './ScrollProgressBar';

interface HeaderProps {
  onFocusSearch: () => void;
}

export function Header({ onFocusSearch }: HeaderProps) {
  const { cartCount, cartPulseTick, wishlist, setCartOpen, setWishlistOpen } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-border-sage/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-2 px-3.5 sm:h-[72px] sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 transition-opacity duration-200 hover:opacity-90 sm:gap-3"
        >
          <BrandMark className="size-9 shrink-0 sm:size-10" />
          <div className="flex min-w-0 flex-col leading-tight">
            <span
              translate="no"
              className="truncate font-display text-[15.5px] font-semibold tracking-tight text-forest-900 sm:text-[18px]"
            >
              {STORE_CONFIG.brandName}
            </span>
            <span className="truncate text-[10.5px] font-medium tracking-wide text-gold-700 sm:text-[11px]">
              {STORE_CONFIG.subTagline}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          <a href="#catalog" className="nav-link-underline text-[14px] font-medium text-ink-900 transition-colors hover:text-forest-900">
            Products
          </a>
          <a href="#new-arrivals" className="nav-link-underline text-[14px] font-medium text-ink-900 transition-colors hover:text-forest-900">
            New Arrivals
          </a>
          <a href="#popular" className="nav-link-underline text-[14px] font-medium text-ink-900 transition-colors hover:text-forest-900">
            Popular
          </a>
          <a href="#philosophy" className="nav-link-underline text-[14px] font-medium text-ink-900 transition-colors hover:text-forest-900">
            Philosophy
          </a>
          <a href="#faq" className="nav-link-underline text-[14px] font-medium text-ink-900 transition-colors hover:text-forest-900">
            Ordering Help
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Search products"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink-900 transition-[background-color,transform] duration-150 hover:bg-forest-50 active:scale-95 sm:size-10"
          >
            <Search className="size-[19px]" strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Open wishlist (${wishlist.length} saved)`}
            className="relative hidden size-10 items-center justify-center rounded-full text-ink-900 transition-[background-color,transform] duration-150 hover:bg-forest-50 active:scale-95 lg:inline-flex"
          >
            <Heart className="size-[19px]" strokeWidth={1.8} />
            {wishlist.length > 0 && (
              <span className="absolute right-1 top-1 flex min-w-[18px] items-center justify-center rounded-full bg-gold-600 px-1 text-[10px] font-bold leading-[18px] text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            key={cartPulseTick}
            type="button"
            data-cart-target="desktop"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart (${cartCount} items)`}
            className={`relative inline-flex h-9 items-center gap-1.5 rounded-full bg-forest-900 px-3 text-[13px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-800 active:scale-[0.98] sm:h-10 sm:gap-2 sm:px-4 ${
              cartPulseTick > 0 ? 'cart-catch-pop' : ''
            }`}
          >
            {cartPulseTick > 0 && (
              <span
                aria-hidden="true"
                className="cart-arrival-ring pointer-events-none absolute inset-0 rounded-full border-2 border-gold-500"
              />
            )}
            <ShoppingBag className="size-[16px] sm:size-[17px]" strokeWidth={1.9} />
            <span className="hidden sm:inline">Cart</span>
            <span
              className={`flex min-w-[19px] items-center justify-center rounded-full bg-gold-500 px-1 text-[10.5px] font-bold leading-[19px] text-forest-950 tabular-nums sm:min-w-[20px] sm:px-1.5 sm:text-[11px] sm:leading-[20px] ${
                cartPulseTick > 0 ? 'cart-badge-pop' : ''
              }`}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <ScrollProgressBar />
    </header>
  );
}
