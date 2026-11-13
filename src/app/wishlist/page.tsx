"use client";

import Link from "next/link";
import WatchCard from "@/components/WatchCard";
import { useStore } from "@/components/StoreProvider";
import { getWatch, type Watch } from "@/lib/watches";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = wishlist.map(getWatch).filter(Boolean) as Watch[];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 sm:px-8">
      <header className="border-b border-line pb-10 text-center">
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Saved for Later</p>
        <h1 className="mt-4 font-serif text-5xl font-light sm:text-6xl">Your Wishlist</h1>
      </header>
      {items.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-3xl">Nothing saved yet</p>
          <p className="mx-auto mt-4 max-w-md text-sm text-mist">
            Tap the heart on any watch to keep it here. We’ll let you know if a saved piece is reserved by another client.
          </p>
          <Link href="/shop" className="mt-8 inline-block border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase hover:bg-gold hover:text-ink">
            Explore the Collection
          </Link>
        </div>
      ) : (
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((w) => (
            <WatchCard key={w.slug} watch={w} uidPrefix="wish" />
          ))}
        </div>
      )}
    </div>
  );
}
