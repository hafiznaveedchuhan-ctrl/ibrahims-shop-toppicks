# Feature 005 - Catalog Refresh & Trending Product Expansion

**Status**: In progress -> Done · **Date**: 2026-07-08 · **Owner**: Hafiz Naveed Uddin
**Governed by**: `.specify/memory/constitution.md` (supreme)

## Summary

Refresh the IBRAHIM'S SHOP product catalog after the Cloudflare migration (Feature 004),
based on real Pinterest Trends data (US, Beauty), Pinterest Predicts 2026, and verified
AliExpress listings. Four coordinated changes:

1. **Hide seasonal (expired) products** - Father's Day + 2x 4th-of-July items moved to
   `archivedProducts` (kept for next season, removed from all listings).
2. **Convert promotions to normal catalog** - the 2 June-promo products (Moissanite Tennis
   Necklace, No-Pull Dog Harness) added as regular products; expired promo codes removed.
3. **Image quality fix** - replaced weak/stock/misleading images (concert, cinema, Unsplash)
   with real AliExpress product photos across the active catalog.
4. **Add 6 new trending products** - data-backed, current-trend picks with strong conversion
   copy, real images and AliExpress affiliate links.

## Problem / Motivation

Post-migration the catalog still contained expired seasonal items, an obsolete "promotions"
page with dead codes, several stock/placeholder images, and lacked the current-trend products
that Pinterest data shows are in demand. Sales require a focused, trustworthy, on-trend catalog.

## The 6 New Products (all verified on AliExpress: rating, orders, US-ship where noted)

| Product | Rating | Orders | Affiliate link | Trend source |
|---|---|---|---|---|
| Cat-Eye Magnetic Gel Nail Polish | 4.9 | 10,000+ | _c3NG9Vnd | "cat eye nails" evergreen (CSV) |
| Portable Bladeless Neck Fan (US ship) | 4.9 | 10,000+ | _c3aF2s03 | "portable fan" ~96/100 rising, 80% female |
| Retro Beaded Hair Claw (US ship) | 4.9 | 10,000+ | _c3TJRxBN | "claw clip / boho braids" (CSV) |
| Electric Foot Callus Remover (US ship) | 4.9 | 4,000+ | _c37Z5FkJ | "pedicure ideas / summer toe nails" (CSV) |
| Cat-Eye Nail Magnet Pen (US ship) | 4.9 | 5,000+ | _c39p77n9 | pairs with cat-eye polish |
| INNZA Ice-Cooling IPL Hair Removal | 4.6 | 2,000+ | _c4WVSheF | IPL demand +25%/yr (high-value) |

## User Stories

**US-1 - Shopper discovers on-trend products (P1).** As a Pinterest visitor, I land on a
product page for a current-trend item with attractive, benefit-led copy and real photos, so I
trust it and click through to buy. *Acceptance*: each new product renders at
`/products/<id>` with images, features, benefits, description and a working "Buy on AliExpress"
CTA using the correct affiliate link.

**US-2 - Clean, current catalog (P1).** As the owner, expired seasonal items and dead promo
codes are gone, so the site looks current and trustworthy. *Acceptance*: no Father's Day / 4th
of July products in listings; no promo codes anywhere; 24 active products.

**US-3 - Real images build trust (P2).** As a shopper, every product shows a real product photo
(no stock/concert/cinema placeholders). *Acceptance*: active catalog uses local real images only.

## Constitution Alignment

- **I. Honest Pricing** - `price` field kept in data but never rendered; CTAs send to AliExpress.
- **II. No Fabricated Social Proof** - ratings/orders match the actual AliExpress listings (verified).
- **III. Affiliate Transparency** - affiliate CTAs, `rel="nofollow sponsored"`, disclosure intact.
- **VI. Verify-Live** - live URL + a new product page checked after deploy.
- **VII. Spec-Driven** - this spec + plan + tasks precede/accompany the change (retroactively
  documenting the catalog work done since Feature 004).
- **VIII. Browser-Verified** - rendered product pages/meta verified on the live Cloudflare URL.

## Out of Scope
- Pinterest pin creation (delivered separately as PDF kits), custom .com domain, Rich Pins.

## Success Criteria
1. 24 active products; 3 archived (seasonal) retained for reuse.
2. 6 new products live with correct affiliate links + real images.
3. CI (lint + typecheck + static build) passes; Cloudflare auto-deploys.
4. No promo codes; no stock/misleading images in active catalog.

## ADR note
No new ADR required: this is a content/catalog change using the established data-driven product
pattern (`src/lib/data.ts`) - no architectural decision, no new dependency, no cross-cutting
concern (per the ADR significance checklist). Hosting/build architecture is governed by ADR-0006.
