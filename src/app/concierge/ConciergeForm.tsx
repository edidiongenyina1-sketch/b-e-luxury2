"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { watches } from "@/lib/watches";

const TYPES = [
  { id: "virtual", label: "Video Viewing", note: "See the watch live on camera" },
  { id: "question", label: "Ask an Expert", note: "Sizing, authenticity, delivery" },
  { id: "source", label: "Source a Watch", note: "Find a rare reference" },
  { id: "sell", label: "Sell or Trade-in", note: "Fair, transparent valuation" },
];

export default function ConciergeForm() {
  const params = useSearchParams();
  const initialType = TYPES.some((t) => t.id === params.get("type")) ? params.get("type")! : "virtual";
  const [type, setType] = useState(initialType);
  const [sent, setSent] = useState(false);
  const watchParam = params.get("watch") ?? "";
  const needsDate = type === "virtual";

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center border border-line bg-onyx px-8 py-24 text-center">
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Request Received</p>
        <h2 className="mt-5 font-serif text-4xl font-light">We’ll be in touch shortly.</h2>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
          A member of our client team will contact you to confirm the details. Preview mode: this request was not sent.
        </p>
        <button onClick={() => setSent(false)} className="mt-8 text-xs text-smoke underline underline-offset-4 hover:text-ivory">
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form
      className="border border-line bg-onyx p-6 sm:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <fieldset>
        <legend className="text-[0.7rem] tracking-[0.3em] text-gold uppercase">How may we help?</legend>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {TYPES.map((t) => (
            <button
              type="button"
              key={t.id}
              onClick={() => setType(t.id)}
              aria-pressed={type === t.id}
              className={`border p-4 text-left transition-colors ${
                type === t.id ? "border-gold bg-gold/5" : "border-line hover:border-smoke"
              }`}
            >
              <span className="block font-serif text-lg">{t.label}</span>
              <span className="mt-1 block text-xs text-smoke">{t.note}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-7 sm:grid-cols-2">
        <Field label="Full name" name="name" autoComplete="name" />
        <Field label="Phone (+234)" name="phone" type="tel" autoComplete="tel" />
        <div className="sm:col-span-2">
          <Field label="Email" name="email" type="email" autoComplete="email" />
        </div>

        {type !== "sell" && type !== "source" && (
          <label className="block sm:col-span-2">
            <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">Watch of interest</span>
            <select name="watch" defaultValue={watchParam} className="lux-input text-sm">
              <option value="">I’d like to browse several pieces</option>
              {watches.map((w) => (
                <option key={w.slug} value={w.slug}>
                  {w.brand} {w.model} · {w.reference}
                </option>
              ))}
            </select>
          </label>
        )}

        {needsDate && (
          <>
            <Field label="Preferred date" name="date" type="date" />
            <label className="block">
              <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">Preferred time</span>
              <select name="time" className="lux-input text-sm">
                {["10:00", "12:00", "14:00", "16:00", "18:00"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </>
        )}

        <label className="block sm:col-span-2">
          <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">
            {type === "source" ? "Which reference are you looking for?" : type === "sell" ? "Tell us about your watch" : "Notes"}
          </span>
          <textarea name="notes" rows={3} className="lux-input resize-none text-sm" required={type === "source" || type === "sell"} />
        </label>
      </div>

      <button className="mt-10 w-full bg-gold py-4 text-[0.72rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft">
        Send Request
      </button>
      <p className="mt-4 text-center text-xs text-smoke">Your details are kept in strict confidence.</p>
    </form>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">{label}</span>
      <input required className="lux-input text-sm [color-scheme:light]" {...props} />
    </label>
  );
}
