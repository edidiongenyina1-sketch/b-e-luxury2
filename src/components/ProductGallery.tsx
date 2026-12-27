"use client";

import { useState } from "react";
import WatchArt from "./WatchArt";
import type { Watch } from "@/lib/watches";

type View = "front" | "detail" | "back";
const VIEWS: { id: View; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "detail", label: "Dial" },
  { id: "back", label: "Caseback" },
];

export default function ProductGallery({ watch }: { watch: Watch }) {
  const [view, setView] = useState<View>("front");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);

  const scale = zoom ? 2.2 : view === "detail" ? 2 : 1;
  const origin = zoom ? `${zoom.x}% ${zoom.y}%` : "50% 50%";

  return (
    <div>
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#ffffff,#e3eaf6_75%)]"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom(null)}
      >
        <div className="absolute inset-[20%] rounded-full bg-gold/10 blur-[80px]" />
        <div
          className="absolute inset-0 transition-transform duration-500 ease-[var(--ease-lux)]"
          style={{ transform: `scale(${scale})`, transformOrigin: origin }}
        >
          <WatchArt
            key={view === "back" ? "back" : "front"}
            config={watch.art}
            uid={`pdp-${view === "back" ? "back" : "front"}`}
            view={view === "back" ? "back" : "front"}
            title={`${watch.brand} ${watch.model}, ${view} view`}
            className="animate-fade-up absolute inset-0 m-auto h-[92%]"
          />
        </div>
        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.6rem] tracking-[0.3em] text-smoke uppercase">
          Hover to inspect
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3" role="tablist" aria-label="Gallery views">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            role="tab"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={`group relative aspect-[4/3] overflow-hidden border bg-graphite transition-colors ${
              view === v.id ? "border-gold" : "border-line hover:border-smoke"
            }`}
          >
            <div className="absolute inset-0" style={{ transform: v.id === "detail" ? "scale(2.2)" : undefined }}>
              <WatchArt
                config={watch.art}
                uid={`thumb-${v.id}`}
                view={v.id === "back" ? "back" : "front"}
                shadow={false}
                className="absolute inset-0 m-auto h-[88%]"
              />
            </div>
            <span className="absolute inset-x-0 bottom-0 bg-white/80 py-1 text-[0.58rem] tracking-[0.25em] text-mist uppercase">
              {v.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
