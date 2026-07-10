# ADR 0008 — Etsy Showcase Page (/etsy)

- Status: Accepted
- Date: 2026-07-10

## Context

The owner is opening an Etsy shop (Ibrahimtoppicks) to sell instant-download digital
printables and trackers. Strategy (from the Etsy MASTER Plan v2): hyper-niche products with
HIGH demand + LOW seller competition. Trackers are the flagship line — condition-specific
health trackers (migraine, PCOS, ADHD, chronic illness, recovery) and an underserved PET
tracker category, plus finance trackers, planners and printables/templates.

The Etsy shop and per-listing links are not live yet (account under review, Payoneer pending).
We still want a strong marketing page on ibrahimtoppicks.com now, so the site markets the Etsy
line and the owner can drop in real listing links as each product goes live.

## Decision

1. Add a new static route **/etsy** (`src/app/etsy/page.tsx` + `EtsyClient.tsx`).
2. Data lives in `src/lib/etsy-data.ts` (16 items across 5 categories) with a `link` field that
   is empty until a listing is live (renders a "Coming soon" state) and an `ETSY_SHOP` constant
   for the shop-level CTA.
3. Icons are resolved dynamically from `lucide-react` via namespace import with a Sparkles
   fallback — no risk of a missing named import breaking the static build.
4. Add "Etsy Shop" to the navbar (desktop pills + mobile) and to sitemap.ts.
5. Keep it a client component with a simple category filter; no external data, static-export safe.

## Consequences

- New indexable page markets the Etsy line before listings are live.
- Owner updates `etsy-data.ts` `link` fields (and optional real images) as each listing publishes —
  the "Coming soon" chip automatically becomes a "Get it" button.
- No new dependencies; Cloudflare static export unaffected.
