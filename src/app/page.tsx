import Link from "next/link";
import LiveWatch from "@/components/LiveWatch";
import WatchArt from "@/components/WatchArt";
import WatchCard from "@/components/WatchCard";
import Reveal from "@/components/Reveal";
import { ArrowIcon, ExchangeIcon, LoupeIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { brands, getWatch, watches } from "@/lib/watches";
import { formatNaira } from "@/lib/format";

const marquee = [
  "Rolex", "Patek Philippe", "Audemars Piguet", "Richard Mille", "Vacheron Constantin",
  "A. Lange & Söhne", "Omega", "Cartier", "IWC",
];

export default function Home() {
  const hero = getWatch("vacheron-constantin-overseas-4500v")!;
  const spotlight = getWatch("audemars-piguet-royal-oak-15510st")!;
  const featured = watches.filter((w) => w.featured && w.slug !== hero.slug).slice(0, 4);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(30,79,194,0.16),transparent_55%),radial-gradient(ellipse_at_20%_100%,rgba(30,79,194,0.06),transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 text-center lg:order-1 lg:text-left">
            <p className="animate-fade-up text-[0.68rem] tracking-[0.45em] text-gold uppercase">
              Online · Delivered Nationwide
            </p>
            <h1 className="animate-fade-up mt-6 font-serif text-[3.2rem] leading-[0.95] font-light [animation-delay:150ms] sm:text-7xl lg:text-[6.2rem]">
              Time, held
              <br />
              <em className="text-gold-gradient font-normal">in perfection.</em>
            </h1>
            <p className="animate-fade-up mx-auto mt-8 max-w-md text-base leading-relaxed text-mist [animation-delay:300ms] lg:mx-0">
              The world’s most desired watches, each authenticated by our watchmakers and delivered insured to
              your door, anywhere in Nigeria.
            </p>
            <div className="animate-fade-up mt-10 flex flex-col items-center gap-4 [animation-delay:450ms] sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 bg-gold px-9 py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
              >
                Explore the Collection
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/concierge"
                className="px-6 py-4 text-[0.72rem] tracking-[0.3em] text-ivory uppercase underline-offset-8 hover:text-gold hover:underline"
              >
                Book a Video Viewing
              </Link>
            </div>
          </div>

          <div className="order-1 flex flex-col items-center lg:order-2">
            <div className="relative">
              <div className="absolute inset-[18%] rounded-full bg-gold/20 blur-[90px]" />
              <LiveWatch
                config={hero.art}
                uid="hero"
                title={`${hero.brand} ${hero.model} showing the current time in Lagos`}
                className="animate-float relative h-[46svh] max-h-[560px] min-h-[320px] w-auto"
              />
            </div>
            <Link href={`/watch/${hero.slug}`} className="mt-4 text-center text-xs tracking-[0.2em] text-smoke uppercase hover:text-gold">
              {hero.brand} {hero.model} · showing Lagos time
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- BRAND MARQUEE ---------- */}
      <section aria-label="Brands we offer" className="overflow-hidden border-y border-line py-7">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap">
          {[...marquee, ...marquee].map((b, i) => (
            <span key={i} className="font-serif text-2xl tracking-wide text-mist/70 italic sm:text-3xl">
              {b}
              <span className="ml-16 text-gold not-italic">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:items-end sm:text-left">
          <div>
            <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">New Arrivals</p>
            <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Recent Acquisitions</h2>
          </div>
          <Link href="/shop" className="group inline-flex items-center gap-2 text-[0.7rem] tracking-[0.28em] text-mist uppercase hover:text-gold">
            View all {watches.length} pieces <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((w, i) => (
            <Reveal key={w.slug} delay={i * 120}>
              <WatchCard watch={w} uidPrefix="home" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SPOTLIGHT ---------- */}
      <section className="mt-32 overflow-hidden border-y border-line bg-onyx">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-8 lg:grid-cols-2">
          <Reveal className="relative flex justify-center">
            <div className="absolute inset-[22%] rounded-full bg-[#1d3b6e]/25 blur-[80px]" />
            <WatchArt config={spotlight.art} uid="spotlight" className="relative h-[520px] max-h-[60svh] w-auto max-w-full -rotate-6" />
          </Reveal>
          <Reveal delay={150}>
            <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Watch of the Month</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight font-light sm:text-6xl">
              The octagon
              <br />
              <em className="text-gold-soft">that changed everything.</em>
            </h2>
            <p className="mt-8 max-w-lg leading-relaxed text-mist">
              In 1972 Audemars Piguet dared to price a steel watch like gold. Fifty years on, the Royal Oak’s
              eight hexagonal screws and hand-guilloché Grande Tapisserie dial remain the benchmark of the
              luxury sports watch. Our example is unworn, from 2024, with its complete set.
            </p>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                ["Case", `${spotlight.caseSize}mm Steel`],
                ["Calibre", spotlight.caliber],
                ["Reserve", spotlight.powerReserve],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">{k}</dt>
                  <dd className="mt-2 font-serif text-xl">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href={`/watch/${spotlight.slug}`}
                className="border border-gold px-9 py-4 text-[0.72rem] tracking-[0.3em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink"
              >
                Discover the Piece
              </Link>
              <span className="font-serif text-2xl">{formatNaira(spotlight.price)}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- PROMISE ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal className="text-center">
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">The Gold’s Promise</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-light sm:text-5xl">
            Certainty, in every second.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <LoupeIcon />, title: "Watchmaker Authenticated", body: "A 40-point inspection of case, dial and movement before any watch is offered." },
            { icon: <ShieldIcon />, title: "24-Month Warranty", body: "Every pre-owned piece is covered by our own two-year mechanical warranty." },
            { icon: <TruckIcon />, title: "Insured Delivery", body: "Fully insured, hand-delivered across all 36 states and the FCT, at no cost." },
            { icon: <ExchangeIcon />, title: "Trade-in & Part Exchange", body: "Upgrade your collection with a fair, transparent valuation of your watch." },
          ].map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="bg-ink p-10">
              <div className="text-gold">{p.icon}</div>
              <h3 className="mt-6 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- SHOP BY BRAND ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal>
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">The Maisons</p>
          <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Shop by Brand</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-5">
          {brands.map((b, i) => {
            const count = watches.filter((w) => w.brand === b).length;
            return (
              <Reveal key={b} delay={(i % 5) * 80} className="bg-ink">
                <Link
                  href={`/shop?brand=${encodeURIComponent(b)}`}
                  className="group flex h-40 flex-col justify-between p-6 transition-colors duration-500 hover:bg-graphite"
                >
                  <span className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">
                    {count} {count === 1 ? "piece" : "pieces"}
                  </span>
                  <span className="flex items-end justify-between font-serif text-2xl leading-tight transition-colors group-hover:text-gold-soft">
                    {b}
                    <ArrowIcon className="h-4 w-4 shrink-0 -translate-x-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- CONCIERGE ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-28 sm:px-8">
        <Reveal className="relative overflow-hidden border border-line bg-[radial-gradient(ellipse_at_top,rgba(30,79,194,0.10),transparent_65%)] px-6 py-20 text-center sm:px-16">
          <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Private Client Service</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight font-light sm:text-6xl">
            Searching for something <em className="text-gold-soft">rarer?</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-mist">
            Our concierge sources allocation-only and discontinued references through a trusted network of
            collectors worldwide. Tell us what you’re looking for. We’ll handle the rest, discreetly.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/concierge?type=source"
              className="bg-gold px-9 py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft"
            >
              Source a Watch
            </Link>
            <Link
              href="/concierge"
              className="border border-line px-9 py-4 text-[0.72rem] tracking-[0.3em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
            >
              Video Viewing
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
