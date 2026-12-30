/**
 * Central Store Configuration — Aadya Wealth Wellness
 *
 * TO CONNECT YOUR WHATSAPP NUMBER:
 * Update `whatsappNumber` below using digits only with country code `91`.
 * Example for +91 98765 43210  ->  whatsappNumber: '919876543210'
 *
 * While left empty (''), Order Now and Order Cart buttons still open WhatsApp
 * with the complete pre-filled order message so you can test or share it immediately.
 */
export const STORE_CONFIG = {
  brandName: 'Aadya Wealth Wellness',
  legalName: 'New Aadya Wealth Wellness Pvt. Ltd.',
  tagline: 'Rooted in nature. Inspired by Ayurveda.',
  subTagline: 'Health Blossoms Here',
  whatsappNumber: '', // <-- Paste your WhatsApp number here, e.g. '919876543210'
  addressLine1: 'Shastri Nagar',
  addressLine2: 'Lakhimpur Kheri, Uttar Pradesh – 262701',
  country: 'India',
  currencySymbol: '₹',
  supportHours: 'Mon – Sat · 9:00 AM – 7:00 PM IST',
  dispatchNote: 'Pan-India dispatch confirmed directly via WhatsApp',
  socialNote: 'No payment gateway required — confirm your order & payment directly on WhatsApp.',
} as const;

export function hasConfiguredWhatsApp(): boolean {
  return /^\d{10,15}$/.test(STORE_CONFIG.whatsappNumber.replace(/\D/g, ''));
}
