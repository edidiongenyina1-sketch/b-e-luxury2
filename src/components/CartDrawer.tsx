"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "./StoreProvider";
import WatchArt from "./WatchArt";
import { CloseIcon } from "./Icons";
import { getWatch, type Watch } from "@/lib/watches";
import { formatNaira } from "@/lib/format";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart } = useStore();
  const items = cart.map(getWatch).filter(Boolean) as Watch[];
  const subtotal = items.reduce((s, w) => s + w.price, 0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCartOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${cartOpen ? "" : "pointer-events-none"}`} aria-hidden={!cartOpen}>
      <div
        className={`absolute inset-0 bg-[#0b1d3a]/40 backdrop-blur-sm transition-opacity duration-700 ${cartOpen ? "opacity-100" : "opacity-0"}`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute top-0 right-0 flex h-full w-full max-w-md flex-col border-l border-line bg-onyx transition-transform duration-700 ease-[var(--ease-lux)] ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-6">
          <h2 className="font-serif text-2xl">Your Bag</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="text-mist hover:text-ivory">
            <CloseIcon />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-serif text-2xl text-ivory">Your bag is empty</p>
            <p className="mt-3 text-sm text-mist">Each piece in our collection is one of one. Discover yours.</p>
            <Link
              href="/shop"
              onClick={() => setCartOpen(false)}
              className="mt-8 border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink"
            >
              Explore the Collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((w) => (
                <li key={w.slug} className="flex gap-5 py-6">
                  <Link
                    href={`/watch/${w.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="grid h-28 w-20 shrink-0 place-items-center bg-graphite"
                  >
                    <WatchArt config={w.art} uid={`cart-${w.slug}`} className="h-24" shadow={false} />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <p className="text-[0.65rem] tracking-[0.25em] text-gold uppercase">{w.brand}</p>
                    <p className="mt-1 font-serif text-lg leading-tight">{w.model}</p>
                    <p className="mt-1 text-xs text-smoke">Ref. {w.reference}</p>
                    <div className="mt-auto flex items-end justify-between">
                      <p className="text-sm">{formatNaira(w.price)}</p>
                      <button onClick={() => removeFromCart(w.slug)} className="text-xs text-smoke underline-offset-4 hover:text-ivory hover:underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 py-6">
              <div className="flex justify-between text-sm text-mist">
                <span>Insured delivery</span>
                <span className="text-gold">Complimentary</span>
              </div>
              <div className="mt-3 flex justify-between font-serif text-2xl">
                <span>Subtotal</span>
                <span>{formatNaira(subtotal)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCartOpen(false)}
                className="mt-6 block bg-gold py-4 text-center text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
              >
                Proceed to Checkout
              </Link>
              <p className="mt-4 text-center text-xs text-smoke">Bank transfer, card and Paystack accepted</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
