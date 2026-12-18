import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '@/src/config';
import { DEFAULT_USER_PROFILE, INITIAL_ADDRESSES, INITIAL_ORDERS } from '@/src/data/orders';
import { PRODUCTS } from '@/src/data/products';
import {
  CartItem,
  OrderRecord,
  Product,
  SavedAddress,
  UserProfile,
} from '@/src/types';
import { generateDemoOrderNumber, generateDemoTrackingNumber } from '@/src/utils/format';

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  recentSearches: string[];
  isSignedIn: boolean;
  user: UserProfile;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  toastMessage: string | null;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: string, color: string, size: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToBag: (productId: string) => void;
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  addAddress: (address: Omit<SavedAddress, 'id'>) => void;
  updateAddress: (id: string, patch: Partial<SavedAddress>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  placeDemoOrder: (payload: {
    shippingAddress: Omit<SavedAddress, 'id' | 'isDefault' | 'label'>;
    shippingMethod: 'express' | 'atelier-pickup';
  }) => OrderRecord;
  showToast: (message: string) => void;
  dismissToast: () => void;
}

const STORAGE_KEYS = {
  cart: 'caevula_cart_v1',
  wishlist: 'caevula_wishlist_v1',
  searches: 'caevula_searches_v1',
  auth: 'caevula_auth_v1',
  user: 'caevula_user_v1',
  addresses: 'caevula_addresses_v1',
  orders: 'caevula_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, ['atelier-tote-calfskin', 'tailored-cashmere-coat'])
  );
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.searches, ['Atelier Tote', 'Cashmere Coat', 'Loafer'])
  );
  const [isSignedIn, setIsSignedIn] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.auth, true)
  );
  const [user, setUser] = useState<UserProfile>(() =>
    readStorage(STORAGE_KEYS.user, DEFAULT_USER_PROFILE)
  );
  const [addresses, setAddresses] = useState<SavedAddress[]>(() =>
    readStorage(STORAGE_KEYS.addresses, INITIAL_ADDRESSES)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.searches, JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(isSignedIn));
  }, [isSignedIn]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const dismissToast = () => setToastMessage(null);

  const addToCart = (productId: string, color: string, size: string, quantity = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, selectedColor: color, selectedSize: size, quantity }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const updateCartQuantity = (productId: string, color: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed "${product.name}" from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved "${product.name}" to wishlist`);
      return [productId, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const moveWishlistToBag = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    addToCart(product.id, product.colors[0].name, product.sizes[0], 1);
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const addRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => [trimmed, ...prev.filter((t) => t !== trimmed)].slice(0, 6));
  };

  const clearRecentSearches = () => setRecentSearches([]);

  const signIn = (email: string, name?: string) => {
    setIsSignedIn(true);
    setUser((prev) => {
      const [first, ...rest] = (name?.trim() || `${prev.firstName} ${prev.lastName}`).split(' ');
      return {
        ...prev,
        email: email.trim() || prev.email,
        firstName: first || prev.firstName,
        lastName: rest.join(' ') || prev.lastName,
      };
    });
    showToast('Welcome back to CAEVULA');
  };

  const signOut = () => {
    setIsSignedIn(false);
    showToast('Signed out of your CAEVULA account');
  };

  const updateUserProfile = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
    showToast('Account preferences updated');
  };

  const addAddress = (address: Omit<SavedAddress, 'id'>) => {
    const id = `addr-${Date.now()}`;
    setAddresses((prev) => {
      const cleared = address.isDefault
        ? prev.map((a) => ({ ...a, isDefault: false }))
        : prev;
      return [{ ...address, id }, ...cleared];
    });
    showToast('Address saved to your profile');
  };

  const updateAddress = (id: string, patch: Partial<SavedAddress>) => {
    setAddresses((prev) =>
      prev.map((addr) => {
        if (addr.id === id) return { ...addr, ...patch };
        if (patch.isDefault) return { ...addr, isDefault: false };
        return addr;
      })
    );
    showToast('Address updated');
  };

  const deleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    showToast('Address removed');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    showToast('Default delivery address updated');
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const placeDemoOrder: StoreContextValue['placeDemoOrder'] = ({
    shippingAddress,
    shippingMethod,
  }) => {
    const items = cart
      .map((c) => {
        const product = PRODUCTS.find((p) => p.id === c.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          image: product.image,
          color: c.selectedColor,
          size: c.selectedSize,
          quantity: c.quantity,
          unitPrice: product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const shippingFee =
      shippingMethod === 'atelier-pickup' || subtotal >= BRAND_CONFIG.freeShippingThreshold
        ? 0
        : BRAND_CONFIG.standardShippingFee;

    const now = new Date();
    const deliveryEstimate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString(
      'en-US',
      { month: 'long', day: 'numeric', year: 'numeric' }
    );

    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: generateDemoOrderNumber(),
      date: now.toISOString().slice(0, 10),
      status: 'Confirmed',
      trackingNumber: generateDemoTrackingNumber(),
      carrier:
        shippingMethod === 'atelier-pickup'
          ? 'Florence Atelier Concierge'
          : 'DHL Express Priority',
      estimatedDelivery: deliveryEstimate,
      shippingAddress,
      items,
      subtotal,
      shippingFee,
      total: subtotal + shippingFee,
      stageTimestamps: {
        Placed: 'Just now',
        Confirmed: 'Awaiting Atelier Dispatch',
      },
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Demo order ${newOrder.orderNumber} recorded`);
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        products: PRODUCTS,
        cart,
        wishlist,
        recentSearches,
        isSignedIn,
        user,
        addresses,
        orders,
        toastMessage,
        cartCount,
        cartSubtotal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        moveWishlistToBag,
        addRecentSearch,
        clearRecentSearches,
        signIn,
        signOut,
        updateUserProfile,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        placeDemoOrder,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
