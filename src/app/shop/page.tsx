import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "./ShopClient";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Browse authenticated Rolex, Patek Philippe, Audemars Piguet, Richard Mille and more, priced in Naira.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 sm:px-8">
      <header className="border-b border-line pb-10 text-center">
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Gold’s Luxury</p>
        <h1 className="mt-4 font-serif text-5xl font-light sm:text-6xl">The Collection</h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mist">
          Every timepiece is inspected, authenticated and timed by our watchmakers before it is offered.
        </p>
      </header>
      <Suspense fallback={<div className="h-96" />}>
        <ShopClient />
      </Suspense>
    </div>
  );
}
