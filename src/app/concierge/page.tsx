import type { Metadata } from "next";
import { Suspense } from "react";
import ConciergeForm from "./ConciergeForm";

export const metadata: Metadata = {
  title: "Help & Concierge",
  description: "See any watch live on video, ask an expert, sell your watch or have us source a rare reference.",
};

export default function ConciergePage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-16 px-4 pt-36 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Private Client Service</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] font-light sm:text-6xl">
          Expert help,
          <br />
          <em className="text-gold-soft">wherever you are.</em>
        </h1>
        <p className="mt-8 max-w-md leading-relaxed text-mist">
          Gold’s Luxury is an online-only store. See any watch up close on a live video call before you buy,
          ask our watch experts anything, or let our concierge source allocation-only and discontinued
          references. Selling? Ship your watch to us, fully insured, for a fair valuation.
        </p>
        <dl className="mt-12 space-y-8 border-t border-line pt-10">
          {[
            ["Online Only", "No walk-in shop. Every order ships insured to your door"],
            ["Hours", "Monday to Saturday · 09:00 – 20:00 WAT"],
            ["Response", "Our client team replies within one hour during opening hours"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[0.62rem] tracking-[0.3em] text-smoke uppercase">{k}</dt>
              <dd className="mt-2 font-serif text-xl">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Suspense fallback={<div className="h-96" />}>
        <ConciergeForm />
      </Suspense>
    </div>
  );
}
