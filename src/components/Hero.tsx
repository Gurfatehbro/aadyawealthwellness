import { ArrowDownRight, Leaf, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { formatINR } from '../utils/pricing';
import { openWhatsAppOrder } from '../utils/whatsapp';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

// Four spotless studio-clean packaging photos with zero corner patch artifacts
const HERO_IDS = ['seven-stem-cell', 'dermiwell-syrup', 'gynowell-tonic', 'punarnava-juice'] as const;

export function Hero() {
  const { setSelectedProduct, showToast } = useStore();
  const featured = HERO_IDS.map((id) => getProductById(id)).filter((p) => Boolean(p));

  const handleQuickInquiry = () => {
    const message = [
      `Hello *${STORE_CONFIG.brandName}*,`,
      '',
      'I would like to explore your Ayurvedic & wellness product range and place an order.',
      'Please share product guidance and delivery details.',
    ].join('\n');
    openWhatsAppOrder(message);
    showToast('WhatsApp inquiry message ready', 'info');
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border-sage bg-canvas"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 size-[520px] rounded-full bg-forest-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-[420px] rounded-full bg-gold-100/90 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-[1320px] flex-col justify-between px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-9">
        <div className="grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-6">
            <h1 className="hero-enter font-display text-[clamp(2.35rem,4.6vw,4rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-forest-900">
              Rooted in nature. Inspired by Ayurveda.
            </h1>

            <p className="hero-enter hero-enter-delay-1 mt-5 max-w-[52ch] text-[16px] leading-[1.68] text-ink-600 sm:text-[17px]">
              Explore authentic herbal syrups, capsules, juices, and everyday personal care from{' '}
              <span translate="no" className="font-semibold text-ink-900">
                {STORE_CONFIG.brandName}
              </span>
              . No online payment gateway — add products to your cart or order straight on WhatsApp.
            </p>

            <div className="hero-enter hero-enter-delay-2 mt-8 flex w-full flex-wrap items-center gap-3.5 sm:w-auto">
              <a
                href="#catalog"
                className="btn-sheen inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-forest-900 px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-forest-800 active:translate-y-px"
              >
                Shop All 19 Products
                <ArrowDownRight className="size-4" strokeWidth={2} />
              </a>

              <button
                type="button"
                onClick={handleQuickInquiry}
                className="btn-sheen inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-forest-900/25 bg-white px-5 text-[15px] font-semibold text-forest-900 transition-[background-color,border-color,transform] duration-150 hover:border-forest-900/45 hover:bg-forest-50 active:translate-y-px"
              >
                <WhatsAppIcon className="size-[18px] text-forest-700" />
                Order on WhatsApp
              </button>
            </div>
          </div>

          <div className="hero-enter hero-enter-delay-2 hero-float-group lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
              {featured.map((product, index) => {
                if (!product) return null;
                return (
                  <div
                    key={product.id}
                    className={`${index % 2 === 1 ? 'sm:translate-y-4' : ''}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-border-sage bg-white p-2.5 text-left transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-forest-700/35 hover:shadow-[0_16px_32px_-18px_rgba(13,59,34,0.3)] sm:p-3.5 ${
                        index % 2 === 0 ? 'hero-float-a' : 'hero-float-b'
                      }`}
                    >
                      <div className="mx-auto aspect-square w-full max-w-[215px] overflow-hidden rounded-xl bg-white">
                        <img
                          src={product.image}
                          alt={product.name}
                          width={600}
                          height={600}
                          className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.045]"
                        />
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-2">
                        <span className="truncate text-[13px] font-bold text-ink-900 sm:text-[14px]">
                          {product.name}
                        </span>
                        <span className="shrink-0 text-[13px] font-extrabold text-forest-900 tabular-nums sm:text-[14px]">
                          {formatINR(product.dp)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-ink-600 tabular-nums">
                        <span>{product.packSize}</span>
                        <span className="text-gold-700">PV: {product.pv.toFixed(2)}</span>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hero-enter hero-enter-delay-3 mt-8 grid gap-4 border-t border-border-sage pt-5 sm:grid-cols-3 lg:mt-8">
          <div className="flex items-center gap-3 text-[13.5px] font-medium text-ink-600">
            <Leaf className="size-[18px] shrink-0 text-forest-700" strokeWidth={1.9} />
            <span>Ayurvedic &amp; herbal wellness formulations</span>
          </div>
          <div className="flex items-center gap-3 text-[13.5px] font-medium text-ink-600">
            <WhatsAppIcon className="size-[18px] shrink-0 text-forest-700" />
            <span>Direct WhatsApp ordering, no payment gateway</span>
          </div>
          <div className="flex items-center gap-3 text-[13.5px] font-medium text-ink-600">
            <Truck className="size-[18px] shrink-0 text-forest-700" strokeWidth={1.9} />
            <span>{STORE_CONFIG.addressLine1}, Lakhimpur Kheri dispatch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
