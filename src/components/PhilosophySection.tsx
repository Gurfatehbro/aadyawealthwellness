import { CheckCircle2, Leaf, MapPin, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { Reveal } from './Reveal';

const STEPS = [
  {
    step: '01',
    icon: ShoppingBag,
    title: 'Choose Your Products',
    description:
      'Browse syrups, capsules, juices, and personal care items. Tap Add to Cart to build a combined order, or Order Now for a single product.',
  },
  {
    step: '02',
    icon: WhatsAppIcon,
    title: 'Send Order on WhatsApp',
    description:
      'Your item list, quantities, PV points, and rupee total open automatically inside a clean, ready-to-send WhatsApp message.',
  },
  {
    step: '03',
    icon: CheckCircle2,
    title: 'Confirm Dispatch Directly',
    description:
      'No online card or payment gateway step needed. Confirm availability, address, and your preferred payment option directly in chat.',
  },
];

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="scroll-mt-[72px] border-t border-border-sage bg-gold-100/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <Reveal className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-forest-900">
              Rooted in nature. Inspired by Ayurveda.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.72] text-ink-600">
              At{' '}
              <span translate="no" className="font-semibold text-ink-900">
                {STORE_CONFIG.brandName}
              </span>
              , every formulation brings together classical botanical knowledge and dependable
              everyday convenience — from family digestive and liver tonics to women’s wellness,
              herbal oils, and eco-conscious daily essentials.
            </p>
            <div className="mt-7 flex flex-col gap-3 border-t border-gold-200 pt-6 text-[14px] text-ink-900">
              <div className="flex items-start gap-3">
                <Leaf className="mt-0.5 size-[18px] shrink-0 text-forest-700" strokeWidth={1.9} />
                <span>Whole-rupee transparent DP &amp; MRP pricing with clear PV credit on every item.</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-[18px] shrink-0 text-forest-700" strokeWidth={1.9} />
                <span>
                  {STORE_CONFIG.legalName}, {STORE_CONFIG.addressLine1}, {STORE_CONFIG.addressLine2}.
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="divide-y divide-gold-200 rounded-2xl border border-gold-200 bg-white/95 px-6 sm:px-8">
              {STEPS.map(({ step, icon: Icon, title, description }) => (
                <div key={step} className="flex gap-5 py-7">
                  <div className="flex shrink-0 flex-col items-center gap-2 pt-0.5">
                    <span className="text-[12px] font-bold tracking-wider text-gold-700 tabular-nums">
                      {step}
                    </span>
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-forest-50 text-forest-900">
                      <Icon className="size-5" strokeWidth={1.85} />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-ink-900">{title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-ink-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
