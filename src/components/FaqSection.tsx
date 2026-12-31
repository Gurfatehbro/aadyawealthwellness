import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'Do I need to pay online to place an order?',
    a: 'No. This store intentionally runs without an online payment gateway. Clicking Order Now on any product or Order Cart inside your cart opens WhatsApp with your itemized order ready to send. Payment and delivery confirmation happen directly in chat.',
  },
  {
    q: 'What is the difference between Order Now and Add to Cart?',
    a: 'Order Now immediately prepares a WhatsApp message for that single product. Add to Cart lets you combine multiple products, adjust quantities, review your total savings and PV points, and send everything together with one Order Cart tap.',
  },
  {
    q: 'What do MRP, DP, and PV mean on product cards?',
    a: 'MRP is the maximum retail price, DP is your discounted order price in whole rupees (never decimals), and PV stands for Point Value used for Aadya Wealth Wellness community tracking.',
  },
  {
    q: 'Can I add my delivery address before opening WhatsApp?',
    a: 'Yes. Inside the Cart Drawer, you can optionally enter your name, mobile number, street address, and pincode. They are saved privately in your browser and included neatly in your WhatsApp order message.',
  },
  {
    q: 'Are these Ayurvedic products suitable for everyday use?',
    a: 'Each product lists recommended usage directions inside View Details. If you are pregnant, nursing, taking prescription medication, or managing a chronic condition, consult a qualified healthcare professional before starting any herbal supplement.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-[72px] border-t border-border-sage bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-[-0.015em] text-forest-900">
              Ordering &amp; Product Help
            </h2>
            <p className="mx-auto mt-2.5 max-w-[50ch] text-[15px] text-ink-600">
              Quick answers about direct WhatsApp checkout, pricing, and delivery confirmation.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-9 divide-y divide-border-sage border-y border-border-sage">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15.5px] font-semibold text-ink-900 transition-colors hover:text-forest-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-forest-900 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="pb-5 pr-8 text-[14.5px] leading-[1.7] text-ink-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
