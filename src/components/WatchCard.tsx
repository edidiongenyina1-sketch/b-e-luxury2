import Link from "next/link";
import WatchArt from "./WatchArt";
import { WishlistButton } from "./StoreButtons";
import type { Watch } from "@/lib/watches";
import { formatNaira } from "@/lib/format";

export default function WatchCard({ watch, uidPrefix = "card" }: { watch: Watch; uidPrefix?: string }) {
  return (
    <Link href={`/watch/${watch.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-graphite to-onyx">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(30,79,194,0.12),transparent_60%)] opacity-0 transition-opacity duration-1000 group-hover:opacity-100" />
        <WatchArt
          config={watch.art}
          uid={`${uidPrefix}-${watch.slug}`}
          title={`${watch.brand} ${watch.model}`}
          className="absolute inset-0 m-auto h-[86%] transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06] group-hover:-rotate-2"
        />
        <span className="absolute top-4 left-4 border border-line/80 bg-white/70 px-2.5 py-1 text-[0.6rem] tracking-[0.2em] text-mist uppercase backdrop-blur">
          {watch.condition}
        </span>
        <WishlistButton slug={watch.slug} className="absolute top-4 right-4" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.65rem] tracking-[0.28em] text-gold uppercase">{watch.brand}</p>
          <h3 className="mt-1.5 font-serif text-xl leading-snug text-ivory transition-colors group-hover:text-gold-soft">
            {watch.model}
          </h3>
          <p className="mt-1 text-xs text-smoke">
            Ref. {watch.reference} · {watch.caseSize}mm · {watch.year}
          </p>
        </div>
        <p className="shrink-0 pt-5 text-sm text-ivory">{formatNaira(watch.price)}</p>
      </div>
    </Link>
  );
}
