# Gold’s Luxury — Fine Watch Boutique (Frontend Phase)

Next.js 15 · TypeScript · Tailwind CSS v4. Dark “private salon” design, NGN pricing.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/watches.ts` | Catalogue (14 sample watches, NGN prices) — edit to change stock |
| `src/components/WatchArt.tsx` | Procedural SVG watch renderer (stand-in for product photos) |
| `src/components/StoreProvider.tsx` | Bag + wishlist state (saved in the browser) |
| `src/app/page.tsx` | Home |
| `src/app/shop` | Collection with filters, search, sort |
| `src/app/watch/[slug]` | Product page (gallery, specs, SEO schema) |
| `src/app/checkout` | Checkout UI (no payment yet) |
| `src/app/concierge` | Viewing / sourcing / trade-in requests |
| `src/app/about` | The House, authenticity, warranty, delivery |

## Placeholders to replace before launch

- Salon address, hours and phone (concierge + about pages)
- Prices, conditions and years in `watches.ts`
- Real product photography (swap `WatchArt` for `next/image`)

## Next phases

1. Database (Prisma + PostgreSQL) for products, orders, appointments
2. Paystack checkout + order emails
3. Customer accounts
4. Admin dashboard (stock, orders, appointment inbox)
