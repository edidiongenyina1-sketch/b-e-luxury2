"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

interface StoreState {
  cart: string[];
  wishlist: string[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (slug: string) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  inCart: (slug: string) => boolean;
  inWishlist: (slug: string) => boolean;
}

const StoreContext = createContext<StoreState | null>(null);

const KEY = "golds-luxury-store-v1";

function load(): { cart: string[]; wishlist: string[] } {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      };
    }
  } catch {
    /* storage unavailable */
  }
  return { cart: [], wishlist: [] };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const s = load();
    setCart(s.cart);
    setWishlist(s.wishlist);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
    } catch {
      /* ignore */
    }
  }, [cart, wishlist, hydrated]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
  }, [cartOpen]);

  // Each watch is a unique piece, so the bag holds at most one of each.
  const addToCart = useCallback((slug: string) => {
    setCart((c) => (c.includes(slug) ? c : [...c, slug]));
    setCartOpen(true);
  }, []);
  const removeFromCart = useCallback((slug: string) => setCart((c) => c.filter((s) => s !== slug)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback(
    (slug: string) => setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])),
    [],
  );

  const value = useMemo<StoreState>(
    () => ({
      cart,
      wishlist,
      cartOpen,
      setCartOpen,
      addToCart,
      removeFromCart,
      clearCart,
      toggleWishlist,
      inCart: (s) => cart.includes(s),
      inWishlist: (s) => wishlist.includes(s),
    }),
    [cart, wishlist, cartOpen, addToCart, removeFromCart, clearCart, toggleWishlist],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
