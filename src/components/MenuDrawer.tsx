import { X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import type { ProductCategory } from '../types/product';
import { BrandMark } from './BrandMark';

interface MenuDrawerProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function MenuDrawer({ onSelectCategory }: MenuDrawerProps) {
  const { menuOpen, setMenuOpen } = useStore();
  const { shouldRender, isExiting } = useAnimatedPresence(menuOpen, 230);

  if (!shouldRender) return null;

  const jumpToCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div
        className={`${isExiting ? 'backdrop-exit' : 'backdrop-enter'} fixed inset-0 bg-forest-950/50 backdrop-blur-[2px]`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`${isExiting ? 'drawer-exit-right' : 'drawer-enter-right'} relative z-10 flex h-full w-full max-w-[320px] flex-col bg-white shadow-[-12px_0_40px_rgba(6,33,18,0.2)]`}
      >
        <div className="flex items-center justify-between border-b border-border-sage px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-8" />
            <span translate="no" className="font-display text-[16px] font-semibold text-forest-900">
              {STORE_CONFIG.brandName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink-900 hover:bg-forest-50"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="flex flex-col gap-1 border-b border-border-sage pb-5">
            {[
              { href: '#top', label: 'Home' },
              { href: '#catalog', label: 'All Products' },
              { href: '#new-arrivals', label: 'New Arrivals' },
              { href: '#popular', label: 'Popular Products' },
              { href: '#philosophy', label: 'Wellness Philosophy' },
              { href: '#faq', label: 'Ordering Help' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-semibold text-ink-900 transition-colors hover:bg-forest-50 hover:text-forest-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-5">
            <p className="px-3 text-[12px] font-bold tracking-wide text-gold-700">
              Shop by Category
            </p>
            <div className="mt-2 flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => jumpToCategory(cat)}
                  className="rounded-xl px-3 py-2 text-left text-[14px] font-medium text-ink-600 transition-colors hover:bg-forest-50 hover:text-forest-900"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border-sage bg-canvas px-5 py-4 text-[12.5px] leading-relaxed text-ink-600">
          <p className="font-semibold text-forest-900">{STORE_CONFIG.legalName}</p>
          <p className="mt-0.5">
            {STORE_CONFIG.addressLine1}, {STORE_CONFIG.addressLine2}
          </p>
        </div>
      </aside>
    </div>
  );
}
