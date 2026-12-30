export type ProductCategory =
  | 'All'
  | 'Herbal Syrups'
  | 'Capsules & Drops'
  | "Women's Care"
  | 'Personal Care'
  | 'Nutrition & Juices';

export type CollectionTab = 'all' | 'on-sale' | 'featured' | 'best-rated';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'pv-desc' | 'discount-desc';

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  category: Exclude<ProductCategory, 'All'>;
  packSize: string;
  image: string;
  baseMrp: number;
  baseDp: number;
  mrp: number;
  dp: number;
  pv: number;
  rating: number;
  inStock: boolean;
  tabs: Array<Exclude<CollectionTab, 'all'>>;
  isNewArrival?: boolean;
  isPopular?: boolean;
  summary: string;
  highlights: string[];
  usage: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  cityPincode: string;
  notes: string;
}
