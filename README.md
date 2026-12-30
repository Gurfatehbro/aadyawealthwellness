# Aadya Wealth Wellness

Direct-to-WhatsApp e-commerce storefront for **New Aadya Wealth Wellness Pvt. Ltd.** (Shastri Nagar, Lakhimpur Kheri, Uttar Pradesh – 262701).

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Lucide Icons**.

## Features

- **19 Ayurvedic & Wellness Products** with real packaging photos, MRP, DP, PV values, and star ratings
- **No Payment Gateway** — direct WhatsApp checkout via:
  - **Order Now** under every product (opens WhatsApp with a pre-filled single-product order message)
  - **Add to Cart** + **Order Cart on WhatsApp** inside the slide-over cart drawer (includes itemized quantities, MRP total, savings, total PV, grand total, and optional saved delivery details)
- **Whole-Rupee Pricing Utility** (`src/utils/pricing.ts`) — strictly integer ₹ prices with zero decimals (`₹300 → +₹50 = ₹350`, `₹20 → +₹5 = ₹25`)
- **Search, Collection Tabs, Category Filters & Sorting** (`All Products`, `On Sale`, `Featured Products`, `Best Rated`)
- **Wishlist & `localStorage` Persistence** for cart, wishlist, and optional delivery details
- **Mobile-first Responsive UI** with fixed mobile bottom navigation (`Home`, `Products`, `Cart`, `Wishlist`, `Menu`)

## Connect Your WhatsApp Number

Open `src/config/store.ts` and update `whatsappNumber` using digits only with country code `91`:

```ts
whatsappNumber: '919876543210',
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
