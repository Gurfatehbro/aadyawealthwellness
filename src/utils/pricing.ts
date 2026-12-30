/**
 * Pricing Utility — Aadya Wealth Wellness
 *
 * Whole-rupee markup ratio (NEVER decimals):
 *   - ₹300  ->  +₹50  (ratio 1/6 ≈ 16.67%)  ->  ₹350
 *   - ₹20   ->  +₹5   (minimum ₹5 step)     ->  ₹25
 *
 * Every output is guaranteed to be a clean integer rupee value.
 */
export function calculatePriceIncrease(basePrice: number): number {
  const rawIncrease = basePrice / 6;
  const roundedToFive = Math.round(rawIncrease / 5) * 5;
  return Math.max(5, Math.trunc(roundedToFive));
}

export function applyStoreMarkup(basePrice: number): number {
  return Math.trunc(basePrice) + calculatePriceIncrease(basePrice);
}

export function getDiscountPercent(mrp: number, dp: number): number {
  if (mrp <= 0 || dp >= mrp) return 0;
  return Math.round(((mrp - dp) / mrp) * 100);
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export function formatPV(pv: number): string {
  return pv.toFixed(2);
}
