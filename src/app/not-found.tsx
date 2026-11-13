import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-xl flex-col items-center justify-center px-4 pt-32 text-center">
      <p className="font-serif text-8xl font-light text-gold">404</p>
      <h1 className="mt-4 font-serif text-4xl font-light">This moment has passed.</h1>
      <p className="mt-4 text-mist">The page you were looking for may have been sold, moved or never existed.</p>
      <Link href="/shop" className="mt-10 border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase hover:bg-gold hover:text-ink">
        Return to the Collection
      </Link>
    </div>
  );
}
