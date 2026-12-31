import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import type { CollectionTab, ProductCategory, SortOption } from '../types/product';
import { getDiscountPercent } from '../utils/pricing';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface CatalogSectionProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  query: string;
  onQueryChange: (val: string) => void;
  activeTab: CollectionTab;
  onTabChange: (tab: CollectionTab) => void;
  activeCategory: ProductCategory;
  onCategoryChange: (cat: ProductCategory) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

const TABS: Array<{ id: CollectionTab; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'on-sale', label: 'On Sale' },
  { id: 'featured', label: 'Featured Products' },
  { id: 'best-rated', label: 'Best Rated' },
];

export function CatalogSection({
  searchInputRef,
  query,
  onQueryChange,
  activeTab,
  onTabChange,
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}: CatalogSectionProps) {
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measureIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    const container = tabListRef.current;
    if (!activeEl || !container) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    measureIndicator();
    window.addEventListener('resize', measureIndicator);
    return () => window.removeEventListener('resize', measureIndicator);
  }, [measureIndicator]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeTab !== 'all' && !p.tabs.includes(activeTab)) return false;
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
      );
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.dp - b.dp);
      case 'price-desc':
        return [...list].sort((a, b) => b.dp - a.dp);
      case 'pv-desc':
        return [...list].sort((a, b) => b.pv - a.pv);
      case 'discount-desc':
        return [...list].sort((a, b) => getDiscountPercent(b.mrp, b.dp) - getDiscountPercent(a.mrp, a.dp));
      default:
        return list;
    }
  }, [query, activeTab, activeCategory, sortBy]);

  const hasFilters = query.trim() !== '' || activeTab !== 'all' || activeCategory !== 'All';

  const resetFilters = () => {
    onQueryChange('');
    onTabChange('all');
    onCategoryChange('All');
    onSortChange('featured');
  };

  return (
    <section id="catalog" className="scroll-mt-[72px] bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.015em] text-forest-900">
                Complete Wellness Catalog
              </h2>
              <p className="mt-2 max-w-[58ch] text-[15px] text-ink-600">
                Browse all Ayurvedic syrups, herbal capsules, juices, and personal care essentials. Prices shown in whole rupees.
              </p>
            </div>
            <span className="shrink-0 text-[13.5px] font-semibold text-ink-600 tabular-nums">
              Showing {filtered.length} of {PRODUCTS.length} products
            </span>
          </div>
        </Reveal>

        {/* Sliding Pill Tab Bar matching aadyawealthwellness.com */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Product collections"
          className="no-scrollbar relative mt-7 flex gap-2 overflow-x-auto border-b border-border-sage pb-3"
        >
          {indicator.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-[38px] rounded-full bg-forest-900 transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${indicator.width}px`,
                transform: `translate3d(${indicator.left}px, 0, 0)`,
              }}
            />
          )}
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`relative z-10 h-[38px] shrink-0 rounded-full px-4 text-[13.5px] font-semibold transition-colors duration-200 ${
                  active
                    ? indicator.ready
                      ? 'text-white'
                      : 'bg-forest-900 text-white'
                    : 'border border-border-sage bg-white text-ink-900 hover:border-forest-700/40 hover:bg-forest-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search, Sort & Category Controls */}
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
                strokeWidth={2}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search products (e.g. Livowell, Rose Soap)…"
                aria-label="Search wellness products"
                className="h-11 w-full rounded-xl border border-border-sage bg-white pl-10 pr-9 text-[14px] text-ink-900 placeholder:text-ink-400 transition-colors hover:border-forest-700/35 focus:border-forest-900"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-400 hover:bg-forest-50 hover:text-ink-900"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="relative inline-flex h-11 w-full items-center sm:w-auto">
              <SlidersHorizontal
                className="pointer-events-none absolute left-3.5 size-4 text-ink-600"
                strokeWidth={1.9}
              />
              <label htmlFor="sort-products" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-products"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-11 w-full rounded-xl border border-border-sage bg-white pl-10 pr-4 text-[13.5px] font-medium text-ink-900 transition-colors hover:border-forest-700/35 focus:border-forest-900 sm:w-auto"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="pv-desc">Highest PV First</option>
                <option value="discount-desc">Biggest Savings</option>
              </select>
            </div>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-[background-color,color,border-color,transform] duration-150 active:scale-95 ${
                    active
                      ? 'bg-gold-100 text-gold-700 ring-1 ring-gold-500/45'
                      : 'bg-white text-ink-600 ring-1 ring-border-sage hover:text-forest-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid with Staggered Scroll Reveals */}
        {filtered.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product, idx) => (
              <Reveal key={product.id} delayMs={Math.min(idx % 4, 3) * 45} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border-sage bg-white px-6 py-16 text-center">
            <p className="font-display text-[22px] font-semibold text-forest-900">
              No matching products found
            </p>
            <p className="mt-2 max-w-md text-[14.5px] text-ink-600">
              Try a different product name or reset your filters to view the full Aadya Wealth Wellness range.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="btn-sheen mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-forest-900 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-forest-800"
              >
                Show All Products
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
