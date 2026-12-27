"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useStore } from "./StoreProvider";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const nav = [
  { href: "/shop", label: "Collection" },
  { href: "/shop?brand=Rolex", label: "Rolex" },
  { href: "/shop?brand=Patek%20Philippe", label: "Patek Philippe" },
  { href: "/concierge", label: "Concierge" },
  { href: "/about", label: "The House" },
];

export default function Header() {
  const { cart, wishlist, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const solid = scrolled || menuOpen || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
        solid ? "border-b border-line/70 bg-ink/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="hidden border-b border-line/50 py-2 text-center text-[0.65rem] tracking-[0.3em] text-mist md:block">
        COMPLIMENTARY INSURED DELIVERY ACROSS NIGERIA · 100% AUTHENTIC · SHOP ONLINE 24/7
      </div>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <div className="flex flex-1 items-center gap-8">
          <button
            className="text-ivory lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <nav className="hidden gap-8 lg:flex" aria-label="Main">
            {nav.slice(0, 3).map((n) => (
              <Link key={n.href} href={n.href} className="text-[0.72rem] tracking-[0.22em] text-mist uppercase transition-colors hover:text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <Logo />

        <div className="flex flex-1 items-center justify-end gap-5 sm:gap-7">
          <nav className="hidden gap-8 lg:flex" aria-label="Secondary">
            {nav.slice(3).map((n) => (
              <Link key={n.href} href={n.href} className="text-[0.72rem] tracking-[0.22em] text-mist uppercase transition-colors hover:text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/shop" aria-label="Search the collection" className="hidden text-ivory transition-colors hover:text-gold sm:block">
            <SearchIcon />
          </Link>
          <Link href="/wishlist" aria-label={`Wishlist, ${wishlist.length} items`} className="relative text-ivory transition-colors hover:text-gold">
            <HeartIcon />
            {wishlist.length > 0 && <Badge n={wishlist.length} />}
          </Link>
          <button onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${cart.length} items`} className="relative text-ivory transition-colors hover:text-gold">
            <BagIcon />
            {cart.length > 0 && <Badge n={cart.length} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-line/70 bg-ink transition-[max-height] duration-700 ease-[var(--ease-lux)] lg:hidden ${
          menuOpen ? "max-h-[28rem] border-t" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-6" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b border-line/60 py-4 font-serif text-2xl text-ivory">
              {n.label}
            </Link>
          ))}
          <Link href="/wishlist" className="py-4 font-serif text-2xl text-ivory">
            Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-ink">
      {n}
    </span>
  );
}
