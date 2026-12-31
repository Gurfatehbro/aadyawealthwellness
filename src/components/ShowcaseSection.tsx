import { ArrowRight } from 'lucide-react';
import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

interface ShowcaseSectionProps {
  id: string;
  title: string;
  subtitle: string;
  products: Product[];
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'white' | 'tint';
}

export function ShowcaseSection({
  id,
  title,
  subtitle,
  products,
  actionLabel,
  onAction,
  variant = 'white',
}: ShowcaseSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-[72px] border-t border-border-sage py-14 sm:py-20 ${
        variant === 'tint' ? 'bg-forest-50/70' : 'bg-white'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.7rem,2.8vw,2.35rem)] font-semibold leading-tight tracking-[-0.015em] text-forest-900">
                {title}
              </h2>
              <p className="mt-2 max-w-[54ch] text-[15px] text-ink-600">{subtitle}</p>
            </div>
            {actionLabel && onAction && (
              <button
                type="button"
                onClick={onAction}
                className="group inline-flex shrink-0 items-center gap-1.5 self-start text-[14px] font-semibold text-forest-900 transition-colors hover:text-gold-700 sm:self-auto"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, idx) => (
            <Reveal key={product.id} delayMs={Math.min(idx % 4, 3) * 50} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
