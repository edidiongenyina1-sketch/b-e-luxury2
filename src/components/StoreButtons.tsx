"use client";

import { useStore } from "./StoreProvider";
import { HeartIcon } from "./Icons";

export function WishlistButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { inWishlist, toggleWishlist } = useStore();
  const active = inWishlist(slug);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(slug);
      }}
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`transition-colors ${active ? "text-gold" : "text-mist hover:text-ivory"} ${className}`}
    >
      <HeartIcon filled={active} />
    </button>
  );
}

export function AddToBagButton({ slug }: { slug: string }) {
  const { inCart, addToCart, setCartOpen } = useStore();
  const added = inCart(slug);
  return (
    <button
      onClick={() => (added ? setCartOpen(true) : addToCart(slug))}
      className="w-full bg-gold py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
    >
      {added ? "In Your Bag · View" : "Add to Bag"}
    </button>
  );
}
