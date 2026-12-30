import { MapPin } from 'lucide-react';
import { hasConfiguredWhatsApp, STORE_CONFIG } from '../config/store';
import { CATEGORIES } from '../data/products';
import type { ProductCategory } from '../types/product';
import { BrandMark } from './BrandMark';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

interface FooterProps {
  onSelectCategory: (cat: ProductCategory) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const configured = hasConfiguredWhatsApp();

  const jumpToCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-900 pb-24 text-white lg:pb-10">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="size-11 shrink-0 ring-1 ring-white/20 rounded-2xl" />
              <div>
                <p translate="no" className="font-display text-[20px] font-semibold text-white">
                  {STORE_CONFIG.brandName}
                </p>
                <p className="text-[12px] font-medium text-gold-200">
                  {STORE_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[44ch] text-[14px] leading-[1.7] text-[#CFE0D5]">
              {STORE_CONFIG.socialNote}
            </p>
            <div className="mt-5 flex items-start gap-2.5 text-[13.5px] text-[#DCE8DF]">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-500" />
              <span>
                {STORE_CONFIG.legalName} — {STORE_CONFIG.addressLine1}, {STORE_CONFIG.addressLine2}
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13.5px] font-bold text-gold-200">Explore</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] text-[#D7E5DC]">
              <li><a href="#top" className="transition-colors hover:text-white">Home</a></li>
              <li><a href="#catalog" className="transition-colors hover:text-white">All Products</a></li>
              <li><a href="#new-arrivals" className="transition-colors hover:text-white">New Arrivals</a></li>
              <li><a href="#popular" className="transition-colors hover:text-white">Popular Products</a></li>
              <li><a href="#philosophy" className="transition-colors hover:text-white">Wellness Philosophy</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[13.5px] font-bold text-gold-200">Categories</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[13.5px] text-[#D7E5DC]">
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => jumpToCategory(cat)}
                    className="text-left transition-colors hover:text-white"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13.5px] font-bold text-gold-200">WhatsApp Desk</h3>
            <div className="mt-4 rounded-2xl border border-white/15 bg-forest-800/65 p-4 text-[13.5px] text-[#E0ECE4]">
              <div className="flex items-center gap-2 font-semibold text-white">
                <WhatsAppIcon className="size-4 text-gold-500" />
                <span>Direct Order Support</span>
              </div>
              <p className="mt-2 leading-relaxed text-[#CFE0D5]">
                {configured
                  ? `Connected WhatsApp: +${STORE_CONFIG.whatsappNumber.replace(/\D/g, '')}`
                  : 'WhatsApp number will be linked shortly in src/config/store.ts.'}
              </p>
              <p className="mt-2 text-[12px] text-[#B8CEC0]">{STORE_CONFIG.supportHours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-[12.5px] text-[#BFD3C6] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.legalName}. All rights reserved.
          </p>
          <p className="max-w-[60ch] sm:text-right">
            Ayurvedic &amp; herbal products support general wellness and are not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </div>
    </footer>
  );
}
