# Implementation Plan: 360° Site Enhancement

**Branch**: `001-site-enhancement-360` | **Date**: 2026-06-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-site-enhancement-360/spec.md`

## Summary

Audit-driven hardening of an existing Next.js 14 affiliate site across seven slices: affiliate
`rel` compliance, per-page SEO metadata + structured data, GA4 conversion events, image
re-compression, security headers, a homepage digital-products section, and a type-safety/dead-code
cleanup. Approach is surgical edits to existing components/pages/config plus three new tiny helpers
(`lib/analytics.ts`, `lib/types.ts`, structured-data builders), an image-compression script, and
three static assets. No architectural change; no new runtime dependency. Every user-facing change
is Playwright-verified.

## Technical Context

**Language/Version**: TypeScript 5 (strict), React 18, Next.js 14.2.3 (App Router)  
**Primary Dependencies**: next, react, lucide-react, @anthropic-ai/sdk (existing); `sharp` as a
dev-only tool for image compression (build-time/local script, not shipped to runtime)  
**Storage**: None (data in `src/lib/data.ts` / `blog.ts`; in-memory rate-limit)  
**Testing**: Manual + Playwright browser verification (`browsing-with-playwright`); `npm run build`
as the type/compile gate. No unit-test framework in repo (none added).  
**Target Platform**: Vercel (Hobby), Node 24; raw `<img>`, `images.unoptimized: true`  
**Project Type**: web (single Next.js app, App Router under `src/app`)  
**Performance Goals**: ≥50% product-image payload reduction; preserve lazy-loading  
**Constraints**: No `next/image` migration; no Upstash/Sentry; CSP Report-Only at most; never
render AliExpress prices (Constitution I)  
**Scale/Scope**: 19 products, 25 blog posts, ~15 routes, 6 components touched

## Constitution Check

*GATE: Must pass before implementation. Re-check after design.*

| Principle | Compliance in this plan |
|---|---|
| I. Honest Pricing (No AliExpress prices) | ✅ Product JSON-LD `offers` omits any price value (FR-005); only `url`+`availability`. Homepage digital section shows prices — allowed (Gumroad exception). Re-verify in implement. |
| II. No Fabricated Social Proof | ✅ `aggregateRating` uses the EXISTING `rating`/`reviews` data already in `data.ts` (not newly invented); dead `testimonials` removed, not surfaced. |
| III. Affiliate Transparency & Link Hygiene | ✅ Core deliverable — FR-001/002 add `rel="sponsored nofollow noopener noreferrer"` to all AliExpress links; Gumroad links left exempt. |
| IV. Child-Safe Marketing | ✅ No marketing-claim changes; copy untouched except neutral metadata. |
| V. Build & Deploy Gate | ✅ `npm run build` after every slice; commit author rules apply at deploy. |
| VI. Verify-Live | ✅ Verification section requires live check post-deploy. |
| VII. Spec-Driven | ✅ This plan derives from spec.md FR-001..FR-020; tasks next. |
| VIII. Browser-Verified | ✅ Each slice has a Playwright verification step (SC-009). |

**Result: PASS** — no violations; Complexity Tracking not required.

## Project Structure

### Documentation (this feature)

```text
specs/001-site-enhancement-360/
├── spec.md              # complete
├── plan.md              # this file
├── checklists/
│   └── requirements.md  # complete (PASS)
└── tasks.md             # next (sp.tasks)
```

### Source Code (repository root) — files this feature touches

```text
src/
├── app/
│   ├── layout.tsx                 # Organization JSON-LD, viewport, theme-color, manifest/icons
│   ├── page.tsx                   # + Digital Systems section (above newsletter)
│   ├── products/page.tsx          # + metadata; type the icon map
│   ├── about/page.tsx             # + metadata
│   ├── contact/page.tsx           # + metadata
│   ├── promotions/page.tsx        # + metadata; type Deal
│   ├── shop-now/page.tsx          # + metadata
│   ├── digital-store/page.tsx     # + metadata; type DigitalProduct
│   ├── products/[productId]/
│   │   ├── page.tsx               # enrich Product JSON-LD + BreadcrumbList (no price)
│   │   └── ProductDetail.tsx      # type props; affiliate_click events
│   └── api/subscribe/route.ts     # rate-limit + logged errors
├── components/
│   ├── ProductCard.tsx            # rel fix + affiliate_click
│   ├── Footer.tsx                 # rel fix + affiliate_click
│   ├── ChatWidget.tsx             # rel fix + affiliate_click + chat_open
│   └── NewsletterSignup.tsx       # newsletter_signup event
└── lib/
    ├── data.ts                    # remove dead testimonials; export Product/DigitalProduct types
    ├── types.ts                   # NEW: shared interfaces (or co-locate in data.ts)
    ├── analytics.ts               # NEW: safe gtag track() helper
    └── seo.ts                     # NEW (optional): JSON-LD builders (Organization/Product/Breadcrumb)

next.config.mjs                    # security headers()
.gitignore                         # add .env
public/
├── manifest.json                  # NEW
├── og-image.png                   # NEW (1200x630)
├── apple-touch-icon.png           # NEW (180x180)
├── sitemap.xml                    # DELETE (conflicts with dynamic sitemap.ts)
└── images/*                       # re-compressed (script)
scripts/
└── compress-images.mjs            # NEW dev script (sharp)
```

**Structure Decision**: Single Next.js App-Router project. Changes are localized edits to existing
files plus 3 small `lib/` helpers and one dev script. New helpers keep the edits DRY (one `track()`
reused across 5 call-sites; JSON-LD builders reused across layout + product page). The image script
is dev-only and does not enter the runtime bundle.

## Implementation Phases (high level → detailed in tasks.md)

1. **Foundation (blocking)**: `lib/analytics.ts`, `lib/types.ts`, `lib/seo.ts` — small, shared,
   no behavior change. Unblocks the rest.
2. **P1 Compliance**: affiliate `rel` across ProductCard/Footer/ChatWidget.
3. **P1 SEO**: page metadata (6 pages), Product/Breadcrumb/Organization JSON-LD, viewport/theme,
   delete static sitemap, add manifest/og-image/apple-touch-icon.
4. **P2 Analytics**: wire 4 events via `track()`.
5. **P2 Performance**: image compression script + reference updates + fallback check.
6. **P2 Security**: next.config headers, `.gitignore`, subscribe rate-limit.
7. **P3 Conversion**: homepage Digital Systems section.
8. **P3 Code quality**: apply types to the 4 `any` offenders; remove dead testimonials.
9. **Polish**: full `npm run build`, Playwright sweep (desktop+mobile), live-deploy verify.

## Complexity Tracking

No constitution violations — section intentionally empty.
