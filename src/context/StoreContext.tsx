import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products';
import type { CartItem, CustomerDetails, Product } from '../types/product';

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info';
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  customer: CustomerDetails;
  cartOpen: boolean;
  wishlistOpen: boolean;
  menuOpen: boolean;
  selectedProduct: Product | null;
  toast: ToastState | null;
  cartPulseTick: number;
  cartCount: number;
  cartTotals: {
    mrpTotal: number;
    grandTotal: number;
    savings: number;
    totalPv: number;
    itemCount: number;
  };
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getCartQty: (productId: string) => number;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  updateCustomer: (patch: Partial<CustomerDetails>) => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setSelectedProduct: (product: Product | null) => void;
  triggerCartPulse: () => void;
  showToast: (message: string, tone?: 'success' | 'info') => void;
}

const CART_KEY = 'aadya_wellness_cart_v1';
const WISHLIST_KEY = 'aadya_wellness_wishlist_v1';
const CUSTOMER_KEY = 'aadya_wellness_customer_v1';

const DEFAULT_CUSTOMER: CustomerDetails = {
  name: '',
  phone: '',
  address: '',
  cityPincode: '',
  notes: '',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readJson<CartItem[]>(CART_KEY, []);
    return Array.isArray(saved)
      ? saved.filter((item) => item && typeof item.productId === 'string' && item.quantity > 0 && Boolean(getProductById(item.productId)))
      : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = readJson<string[]>(WISHLIST_KEY, []);
    return Array.isArray(saved) ? saved.filter((id) => Boolean(getProductById(id))) : [];
  });

  const [customer, setCustomer] = useState<CustomerDetails>(() => ({
    ...DEFAULT_CUSTOMER,
    ...readJson<Partial<CustomerDetails>>(CUSTOMER_KEY, {}),
  }));

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [cartPulseTick, setCartPulseTick] = useState(0);

  const triggerCartPulse = useCallback(() => {
    setCartPulseTick((n) => n + 1);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // ignore
    }
  }, [customer]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((curr) => (curr && curr.id === toast.id ? null : curr));
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Close overlays with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedProduct) setSelectedProduct(null);
        else if (cartOpen) setCartOpen(false);
        else if (wishlistOpen) setWishlistOpen(false);
        else if (menuOpen) setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct, cartOpen, wishlistOpen, menuOpen]);

  // Lock body scroll when drawer or modal is open
  useEffect(() => {
    const anyOpen = cartOpen || wishlistOpen || menuOpen || Boolean(selectedProduct);
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen, wishlistOpen, menuOpen, selectedProduct]);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  const addToCart = useCallback(
    (productId: string, qty = 1) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.trunc(qty));
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.min(99, i.quantity + safeQty) } : i
          );
        }
        return [...prev, { productId, quantity: Math.min(99, safeQty) }];
      });
      showToast(`${product.name} added to cart`);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, qty: number) => {
    const safeQty = Math.trunc(qty);
    if (safeQty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(99, safeQty) } : i))
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      if (product) showToast(`${product.name} removed from cart`, 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    showToast('Cart cleared', 'info');
  }, [showToast]);

  const getCartQty = useCallback(
    (productId: string) => cart.find((i) => i.productId === productId)?.quantity ?? 0,
    [cart]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (product) {
          showToast(exists ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`, 'info');
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const updateCustomer = useCallback((patch: Partial<CustomerDetails>) => {
    setCustomer((prev) => ({ ...prev, ...patch }));
  }, []);

  const cartTotals = useMemo(() => {
    let mrpTotal = 0;
    let grandTotal = 0;
    let totalPv = 0;
    let itemCount = 0;
    for (const item of cart) {
      const p = getProductById(item.productId);
      if (!p) continue;
      mrpTotal += p.mrp * item.quantity;
      grandTotal += p.dp * item.quantity;
      totalPv += p.pv * item.quantity;
      itemCount += item.quantity;
    }
    return {
      mrpTotal,
      grandTotal,
      savings: Math.max(0, mrpTotal - grandTotal),
      totalPv,
      itemCount,
    };
  }, [cart]);

  useEffect(() => {
    const base = 'Aadya Wealth Wellness — Rooted in Nature, Inspired by Ayurveda';
    document.title = cartTotals.itemCount > 0 ? `(${cartTotals.itemCount}) ${base}` : base;
  }, [cartTotals.itemCount]);

  const value: StoreContextValue = {
    cart,
    wishlist,
    customer,
    cartOpen,
    wishlistOpen,
    menuOpen,
    selectedProduct,
    toast,
    cartPulseTick,
    cartCount: cartTotals.itemCount,
    cartTotals,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartQty,
    toggleWishlist,
    isWishlisted,
    updateCustomer,
    setCartOpen,
    setWishlistOpen,
    setMenuOpen,
    setSelectedProduct,
    triggerCartPulse,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
