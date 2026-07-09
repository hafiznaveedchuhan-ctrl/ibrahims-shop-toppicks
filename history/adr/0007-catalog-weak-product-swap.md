# ADR 0007 — Catalog Refresh: Drop Weak Smartwatch, Verify & Refresh 5 Products

- Status: Accepted
- Date: 2026-07-09

## Context

A demand + trust audit was run on six catalog products flagged as potentially weak for the
July–October 2026 window (USA/Europe focus, no hallucination — findings backed by web research):

| Product | Rating/Reviews (old) | Verdict |
|---|---|---|
| Smart Posture Corrector | 4.8 / 3241 | Keep — market growing (8.7% CAGR), evergreen |
| LIGE Smart Fitness Band | 4.1 / 118 | **Drop** — weak rating, documented cheap-smartwatch quality complaints, low brand trust |
| Aroma Diffuser | 4.9 / 8000 | Keep — fall = peak home-fragrance season |
| Mini Projector | 4.5 / 5000 | Keep — Aug back-to-school demand peak |
| EMS Face Roller | 4.9 / 700 | Keep — microcurrent is a decade-long top beauty category |
| Diamond French Nails | 4.9 / 278 | Keep — press-ons are the #1 nail trend of 2026 |

For the five kept products the owner re-sourced stronger, higher-proof AliExpress listings
(more reviews, more orders, US shipping) and generated fresh affiliate tracking links.

## Decision

1. **Drop the LIGE Smart Fitness Band** (productId `smart-fitness-band`) and **replace it with an
   Astronaut Galaxy Star Projector** (productId `galaxy-star-projector`) — a viral 2026
   cozy-bedroom product (4.7★, 837 reviews, 5,000+ sold) that fills the same low-cost gift slot
   with far higher trust and perfect Aug–Dec seasonality.
2. **Refresh affiliate links** for posture-corrector, aroma-diffuser, mini-projector,
   diamond-french-nails to the newly verified listings.
3. **Retool the EMS product** (productId kept as `ems-face-roller` to preserve URLs/pins) to match
   the verified listing: a 7-Color LED + EMS + Heat Face & Neck lifting device
   (4.9★, 2,283 reviews, 10,000+ sold). Name, tagline, features, benefits and description updated.
4. **Germany exclusion**: the EMS device and Galaxy Projector cannot be promoted in Germany per
   AliExpress Portals — Germany removed from their `targetAudience`.
5. Updated stray references (blog entry, ChatWidget label/route, lookbook list) so no route 404s.

## Consequences

- All 24 active products carry verified, working affiliate links (owner's ID 7086284978).
- `productId` `smart-fitness-band` is retired; `/products/smart-fitness-band` no longer resolves
  (intended — the product is dropped). New route `/products/galaxy-star-projector` added.
- Galaxy Projector ships with placeholder nebula images (`GALAXY-1/2.jpg`) to be replaced with
  final product/Grok imagery.
- CLAUDFARE marketing docs (pin kit, Grok prompt kit, affiliate-link record) updated to match.
