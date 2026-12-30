import { useMemo, useRef, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuDrawer } from './components/MenuDrawer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PhilosophySection } from './components/PhilosophySection';
import { ProductModal } from './components/ProductModal';
import { ScrollTopButton } from './components/ScrollTopButton';
import { ShowcaseSection } from './components/ShowcaseSection';
import { Toast } from './components/Toast';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider } from './context/StoreContext';
import { PRODUCTS } from './data/products';
import type { CollectionTab, ProductCategory, SortOption } from './types/product';

function Storefront() {
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<CollectionTab>('all');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const newArrivals = useMemo(() => PRODUCTS.filter((p) => p.isNewArrival), []);
  const popularProducts = useMemo(() => PRODUCTS.filter((p) => p.isPopular), []);

  const handleFocusSearch = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => searchInputRef.current?.focus(), 380);
  };

  const handleSelectCategory = (cat: ProductCategory) => {
    setActiveTab('all');
    setActiveCategory(cat);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-900">
      <Header onFocusSearch={handleFocusSearch} />

      <main>
        <Hero />

        <CatalogSection
          searchInputRef={searchInputRef}
          query={query}
          onQueryChange={setQuery}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <ShowcaseSection
          id="new-arrivals"
          title="New Arrivals"
          subtitle="Fresh additions to the Aadya Wealth Wellness collection — from Rose Soap and 18 Herbs Hair Oil to Diabowell and Seven Stem Cell Powder."
          products={newArrivals}
          variant="white"
          actionLabel="View Full Catalog"
          onAction={() => {
            setActiveTab('all');
            setActiveCategory('All');
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <ShowcaseSection
          id="popular"
          title="Popular Products"
          subtitle="Frequently reordered herbal tonics, drops, and capsules trusted by families across our wellness community."
          products={popularProducts}
          variant="tint"
          actionLabel="See Best Rated"
          onAction={() => {
            setActiveTab('best-rated');
            setActiveCategory('All');
            document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <PhilosophySection />
        <FaqSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />
      <MobileBottomNav />
      <ScrollTopButton />
      <CartDrawer />
      <WishlistDrawer />
      <MenuDrawer onSelectCategory={handleSelectCategory} />
      <ProductModal />
      <Toast />
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
}

export default App;
