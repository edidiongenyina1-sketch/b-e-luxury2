"use client";

import Link from "next/link";
import { useState } from "react";
import WatchArt from "@/components/WatchArt";
import { useStore } from "@/components/StoreProvider";
import { getWatch, type Watch } from "@/lib/watches";
import { formatNaira, nigerianStates } from "@/lib/format";

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const items = cart.map(getWatch).filter(Boolean) as Watch[];
  const subtotal = items.reduce((s, w) => s + w.price, 0);
  const [delivery, setDelivery] = useState<"courier" | "express">("courier");
  const [payment, setPayment] = useState<"paystack" | "transfer">("paystack");
  const [placed, setPlaced] = useState<{ ref: string; name: string } | null>(null);

  if (placed) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-44 text-center sm:px-8">
        <p className="text-[0.68rem] tracking-[0.4em] text-gold uppercase">Order Received</p>
        <h1 className="mt-5 font-serif text-5xl font-light">Thank you, {placed.name}.</h1>
        <p className="mt-6 leading-relaxed text-mist">
          Your reservation <span className="text-ivory">{placed.ref}</span> is confirmed. A member of our client team will
          call you within the hour to arrange payment verification and your insured delivery.
        </p>
        <p className="mt-6 border border-line bg-onyx px-6 py-4 text-xs text-smoke">
          Preview mode: no payment was taken. Paystack checkout connects in the next build phase.
        </p>
        <Link href="/shop" className="mt-10 inline-block border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase hover:bg-gold hover:text-ink">
          Continue Browsing
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-44 text-center sm:px-8">
        <h1 className="font-serif text-5xl font-light">Your bag is empty</h1>
        <Link href="/shop" className="mt-10 inline-block border border-gold px-8 py-3 text-[0.7rem] tracking-[0.28em] text-gold uppercase hover:bg-gold hover:text-ink">
          Explore the Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 sm:px-8">
      <h1 className="font-serif text-5xl font-light">Secure Checkout</h1>
      <div className="mt-12 grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <form
          className="space-y-14"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const name = String(data.get("firstName") || "");
            setPlaced({ ref: `GL-${Date.now().toString(36).toUpperCase().slice(-6)}`, name });
            clearCart();
            window.scrollTo({ top: 0 });
          }}
        >
          <Fieldset step="01" title="Contact">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="firstName" label="First name" autoComplete="given-name" />
              <Field name="lastName" label="Last name" autoComplete="family-name" />
              <Field name="email" label="Email" type="email" autoComplete="email" />
              <Field name="phone" label="Phone (+234)" type="tel" autoComplete="tel" />
            </div>
          </Fieldset>

          <Fieldset step="02" title="Delivery">
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice active={delivery === "courier"} onClick={() => setDelivery("courier")} title="Insured hand delivery" note="Complimentary · 24–72 hrs" />
              <Choice active={delivery === "express"} onClick={() => setDelivery("express")} title="Express same-day" note="Lagos & Abuja · order before 12:00" />
            </div>
            {(
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field name="address" label="Street address" autoComplete="street-address" />
                </div>
                <Field name="city" label="City" autoComplete="address-level2" />
                <label className="block">
                  <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">State</span>
                  <select name="state" required defaultValue="Lagos" className="lux-input text-sm">
                    {nigerianStates.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </Fieldset>

          <Fieldset step="03" title="Payment">
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice active={payment === "paystack"} onClick={() => setPayment("paystack")} title="Card via Paystack" note="Visa, Mastercard, Verve" />
              <Choice active={payment === "transfer"} onClick={() => setPayment("transfer")} title="Bank transfer" note="Details shared after confirmation" />
            </div>
          </Fieldset>

          <button className="w-full bg-gold py-5 text-[0.75rem] font-medium tracking-[0.3em] text-ink uppercase transition-colors hover:bg-gold-soft">
            Reserve & Pay {formatNaira(subtotal)}
          </button>
        </form>

        <aside className="h-fit border border-line bg-onyx p-8 lg:sticky lg:top-32">
          <h2 className="text-[0.7rem] tracking-[0.3em] text-gold uppercase">Order Summary</h2>
          <ul className="mt-6 divide-y divide-line">
            {items.map((w) => (
              <li key={w.slug} className="flex gap-4 py-5">
                <div className="grid h-20 w-16 shrink-0 place-items-center bg-graphite">
                  <WatchArt config={w.art} uid={`co-${w.slug}`} className="h-[72px]" shadow={false} />
                </div>
                <div className="flex-1">
                  <p className="text-[0.6rem] tracking-[0.25em] text-gold uppercase">{w.brand}</p>
                  <p className="font-serif text-lg leading-tight">{w.model}</p>
                  <p className="text-xs text-smoke">Ref. {w.reference}</p>
                </div>
                <p className="text-sm">{formatNaira(w.price)}</p>
              </li>
            ))}
          </ul>
          <dl className="space-y-3 border-t border-line pt-6 text-sm">
            <div className="flex justify-between text-mist"><dt>Subtotal</dt><dd>{formatNaira(subtotal)}</dd></div>
            <div className="flex justify-between text-mist"><dt>Insured delivery</dt><dd className="text-gold">Complimentary</dd></div>
            <div className="flex justify-between pt-3 font-serif text-2xl"><dt>Total</dt><dd>{formatNaira(subtotal)}</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

function Fieldset({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-8 flex items-baseline gap-4">
        <span className="font-serif text-lg text-gold">{step}</span>
        <span className="text-[0.72rem] tracking-[0.3em] uppercase">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-[0.62rem] tracking-[0.25em] text-smoke uppercase">{label}</span>
      <input required className="lux-input text-sm" {...props} />
    </label>
  );
}

function Choice({ active, onClick, title, note }: { active: boolean; onClick: () => void; title: string; note: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border p-5 text-left transition-colors ${active ? "border-gold bg-gold/5" : "border-line hover:border-smoke"}`}
    >
      <span className="flex items-center gap-3">
        <span className={`grid h-4 w-4 place-items-center rounded-full border ${active ? "border-gold" : "border-smoke"}`}>
          {active && <span className="h-2 w-2 rounded-full bg-gold" />}
        </span>
        <span className="text-sm">{title}</span>
      </span>
      <span className="mt-2 block pl-7 text-xs text-smoke">{note}</span>
    </button>
  );
}
