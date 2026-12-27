"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import WatchCard from "@/components/WatchCard";
import { CloseIcon, PlusIcon, SearchIcon } from "@/components/Icons";
import { brands, discount, watches, type Watch } from "@/lib/watches";

const PRICE_BANDS = [
  { id: "u20", label: "Under ₦20M", test: (p: number) => p < 20_000_000 },
  { id: "20-50", label: "₦20M – ₦50M", test: (p: number) => p >= 20_000_000 && p < 50_000_000 },
  { id: "50-100", label: "₦50M – ₦100M", test: (p: number) => p >= 50_000_000 && p < 100_000_000 },
  { id: "100+", label: "₦100M and above", test: (p: number) => p >= 100_000_000 },
];

const SORTS = {
  featured: { label: "Popularity", fn: (a: Watch, b: Watch) => Number(!!b.featured) - Number(!!a.featured) },
  deals: { label: "Biggest Discount", fn: (a: Watch, b: Watch) => discount(b) - discount(a) },
  "price-asc": { label: "Price: Low to High", fn: (a: Watch, b: Watch) => a.price - b.price },
  "price-desc": { label: "Price: High to Low", fn: (a: Watch, b: Watch) => b.price - a.price },
  newest: { label: "Year: Newest", fn: (a: Watch, b: Watch) => b.year - a.year },
} as const;
type SortKey = keyof typeof SORTS;

const uniq = <T,>(arr: T[]) => Array.from(new Set(arr));
const materialGroup = (m: string) => (m.includes("Gold") ? "Gold" : m.includes("Titanium") ? "Titanium" : "Steel");

const FACETS = {
  brand: { label: "Brand", options: brands, get: (w: Watch) => w.brand },
  movement: { label: "Movement", options: uniq(watches.map((w) => w.movement)), get: (w: Watch) => w.movement },
  material: { label: "Case Material", options: ["Steel", "Gold", "Titanium"], get: (w: Watch) => materialGroup(w.caseMaterial) },
  condition: { label: "Condition", options: uniq(watches.map((w) => w.condition)), get: (w: Watch) => w.condition },
  strap: { label: "Strap", options: uniq(watches.map((w) => w.strap)), get: (w: Watch) => w.strap },
  price: { label: "Price", options: PRICE_BANDS.map((b) => b.label), get: (w: Watch) => PRICE_BANDS.find((b) => b.test(w.price))!.label },
} as const;
type FacetKey = keyof typeof FACETS;

export default function ShopClient() {
  const params = useSearchParams();
  const router = useRouter();

  const initial = useMemo(() => {
    const f: Record<FacetKey, string[]> = { brand: [], movement: [], material: [], condition: [], strap: [], price: [] };
    (Object.keys(FACETS) as FacetKey[]).forEach((k) => {
      const v = params.get(k);
      if (v) f[k] = v.split(",");
    });
    return f;
  }, [params]);

  const [filters, setFilters] = useState(initial);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const sortParam = params.get("sort");
  const [sort, setSort] = useState<SortKey>(sortParam && sortParam in SORTS ? (sortParam as SortKey) : "featured");
  const [panelOpen, setPanelOpen] = useState(false);

  // Keep in sync when navigating between brand links in the header
  const [lastParams, setLastParams] = useState(params.toString());
  if (params.toString() !== lastParams) {
    setLastParams(params.toString());
    setFilters(initial);
    setQuery(params.get("q") ?? "");
    if (sortParam && sortParam in SORTS) setSort(sortParam as SortKey);
  }

  const toggle = (k: FacetKey, v: string) => {
    const f = filters;
    const next = { ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] };
    setFilters(next);
    const sp = new URLSearchParams();
    (Object.keys(next) as FacetKey[]).forEach((key) => {
      if (next[key].length) sp.set(key, next[key].join(","));
    });
    const qs = sp.toString();
    setLastParams(qs);
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const clearAll = () => {
    setFilters({ brand: [], movement: [], material: [], condition: [], strap: [], price: [] });
    setQuery("");
    setLastParams("");
    router.replace("/shop", { scroll: false });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return watches
      .filter((w) =>
        (Object.keys(FACETS) as FacetKey[]).every((k) => !filters[k].length || filters[k].includes(FACETS[k].get(w))),
      )
      .filter(
        (w) =>
          !q ||
          [w.brand, w.model, w.reference, w.nickname ?? "", w.dialColor].join(" ").toLowerCase().includes(q),
      )
      .sort(SORTS[sort].fn);
  }, [filters, query, sort]);

  const active = (Object.keys(filters) as FacetKey[]).flatMap((k) => filters[k].map((v) => ({ k, v })));

  const facetPanel = (
    <div className="space-y-2">
      {(Object.keys(FACETS) as FacetKey[]).map((k) => (
        <details key={k} open={k === "brand" || filters[k].length > 0} className="group border-b border-line py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[0.7rem] tracking-[0.28em] text-ivory uppercase">
            {FACETS[k].label}
            <PlusIcon className="h-3.5 w-3.5 text-gold transition-transform duration-500 group-open:rotate-45" />
          </summary>
          <div className="mt-4 space-y-3">
            {FACETS[k].options.map((opt) => {
              const count = watches.filter((w) => FACETS[k].get(w) === opt).length;
              const checked = filters[k].includes(opt);
              return (
                <label key={opt} className="flex cursor-pointer items-center gap-3 text-sm text-mist hover:text-ivory">
                  <input type="checkbox" className="peer sr-only" checked={checked} onChange={() => toggle(k, opt)} />
                  <span
                    className={`grid h-4 w-4 place-items-center border transition-colors peer-focus-visible:ring-1 peer-focus-visible:ring-gold ${
                      checked ? "border-gold bg-gold" : "border-smoke"
                    }`}
                  >
                    {checked && <span className="h-1.5 w-1.5 bg-ink" />}
                  </span>
                  <span className={checked ? "text-ivory" : ""}>{opt}</span>
                  <span className="ml-auto text-xs text-smoke">{count}</span>
                </label>
              );
            })}
          </div>
        </details>
      ))}
    </div>
  );

  return (
    <div className="pt-10">
      {/* Toolbar */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <label className="relative flex w-full items-center md:max-w-sm">
          <SearchIcon className="absolute left-0 h-4 w-4 text-smoke" />
          <span className="sr-only">Search watches</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand, model or reference"
            className="lux-input pl-7 text-sm"
          />
        </label>
        <div className="flex items-center justify-between gap-6">
          <button
            onClick={() => setPanelOpen(true)}
            className="border border-line px-5 py-2.5 text-[0.68rem] tracking-[0.25em] uppercase lg:hidden"
          >
            Filters {active.length > 0 && `(${active.length})`}
          </button>
          <p className="hidden text-xs tracking-[0.2em] text-smoke uppercase sm:block">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="flex items-center gap-3 text-[0.68rem] tracking-[0.2em] text-smoke uppercase">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="lux-input w-auto py-1.5 text-xs tracking-normal text-ivory normal-case"
            >
              {(Object.keys(SORTS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {SORTS[k].label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {active.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {active.map(({ k, v }) => (
            <button
              key={k + v}
              onClick={() => toggle(k, v)}
              className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1.5 text-xs text-gold-soft hover:border-gold"
            >
              {v} <CloseIcon className="h-3 w-3" />
            </button>
          ))}
          <button onClick={clearAll} className="ml-2 text-xs text-smoke underline underline-offset-4 hover:text-ivory">
            Clear all
          </button>
        </div>
      )}

      <div className="mt-10 grid gap-12 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:sticky lg:top-32 lg:block lg:self-start" aria-label="Filters">
          {facetPanel}
        </aside>

        <div>
          {results.length === 0 ? (
            <div className="border border-line py-24 text-center">
              <p className="font-serif text-3xl">Nothing matches, yet.</p>
              <p className="mx-auto mt-4 max-w-md text-sm text-mist">
                Our concierge can source almost any reference within weeks. Try widening your filters, or ask us.
              </p>
              <button onClick={clearAll} className="mt-8 border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase hover:bg-gold hover:text-ink">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((w) => (
                <WatchCard key={w.slug} watch={w} uidPrefix="shop" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${panelOpen ? "" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-[#0b1d3a]/40 transition-opacity duration-500 ${panelOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setPanelOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col bg-onyx transition-transform duration-700 ease-[var(--ease-lux)] ${
            panelOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-6 py-5">
            <h2 className="font-serif text-2xl">Refine</h2>
            <button onClick={() => setPanelOpen(false)} aria-label="Close filters">
              <CloseIcon />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6">{facetPanel}</div>
          <div className="border-t border-line p-6">
            <button
              onClick={() => setPanelOpen(false)}
              className="w-full bg-gold py-3.5 text-[0.7rem] font-medium tracking-[0.28em] text-ink uppercase"
            >
              Show {results.length} {results.length === 1 ? "piece" : "pieces"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
