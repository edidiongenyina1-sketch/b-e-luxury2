import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex flex-col items-center leading-none ${className}`} aria-label="Gold’s Luxury home">
      <span className="font-serif text-2xl tracking-[0.32em] text-ivory sm:text-[1.7rem]">
        GOLD<span className="text-gold">’</span>S
      </span>
      <span className="mt-1 text-[0.55rem] font-medium tracking-[0.62em] text-gold transition-colors group-hover:text-gold-soft">
        LUXURY
      </span>
    </Link>
  );
}
