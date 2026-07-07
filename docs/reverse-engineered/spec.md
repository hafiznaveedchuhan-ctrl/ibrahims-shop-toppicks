# IBRAHIM'S SHOP — Reverse-Engineered Specification

**Version**: 1.0 (Reverse Engineered)
**Date**: 2026-06-09
**Source**: `/aliexpress-toppicks-main` (Next.js 14 App Router)
**Live**: https://aliexpress-toppicks.vercel.app

> This is the specification this codebase *should have been built from*, reconstructed from
> the implementation. It is grounded in real `file:line` evidence and cross-referenced with the
> in-repo governance (`CLAUDE.md`, `.specify/`, `history/adr/`, `specs/`).

---

## Problem Statement

Independent affiliate marketers need a **fast, honest, SEO/GEO-optimised storefront** that curates
AliExpress products and converts off-site social traffic (Pinterest, TikTok, YouTube, Blogger) into
affiliate clicks — **without holding inventory, processing payments, or fabricating social proof**.
Generic store builders either force a checkout/cart model (irrelevant here — checkout happens on
AliExpress) or encourage fake reviews/urgency that violate FTC/ASA rules. This system is a
purpose-built, compliance-first affiliate funnel.

## System Intent

**Target Users**
- **Shoppers** (USA, UK, Canada, Germany, Brazil, Korea + worldwide) browsing curated picks and
  reading buying guides before clicking through to AliExpress.
- **The owner** (single operator) who curates 19 products, publishes blog buying-guides, captures
  newsletter/contact leads, and drives traffic from off-site social channels.

**Core Value Proposition**
A premium-looking, **honest** affiliate catalog: real marketplace ratings (shown as *indicative*),
no invented testimonials, no displayed AliExpress prices (price discovery stays on AliExpress where
it changes daily), plus a 24/7 AI shopping assistant grounded on the catalog.

**Key Capabilities** (evidence in `src/`)
- Curated product catalog + dynamic per-product detail pages (`src/lib/data.ts:1`, `src/app/products/[productId]/`).
- Per-product blog buying-guides with Article/FAQ JSON-LD for GEO (`src/lib/blog.ts:1`, `src/app/blog/[slug]/page.tsx:28`).
- Compliance-safe structured data: Product/Organization/Breadcrumb JSON-LD with **no price** (`src/lib/seo.ts:44`).
- Streaming AI assistant "Ibrahim" over Anthropic Claude with abuse hardening (`src/app/api/chat/route.ts:1`).
- Lead capture: newsletter → Formspree (`src/app/api/subscribe/route.ts:47`); contact → Web3Forms client-side (`src/components/ContactForm.tsx`).
- A separate Gumroad **digital store** — the *only* surface that shows prices (`src/lib/digital.ts`, `src/app/digital-store/`).
- WCAG-AA accessible color system derived from per-product accents (`src/lib/colors.ts:1`).

---

## Functional Requirements

### FR-1: Browse curated catalog
- **What**: Render a grid of curated products with image, badge, tagline, indicative rating, and a CTA.
- **Why**: Primary discovery surface for shoppers arriving from social.
- **Inputs**: None (static data from `src/lib/data.ts`).
- **Outputs**: Product grid (home `src/app/page.tsx`, `src/app/products/page.tsx` + `ProductsClient.tsx`).
- **Side effects**: GA4 page_view; image lazy-load.
- **Success**: Every product card links to its detail page and carries no price.

### FR-2: View product detail
- **What**: Dynamic page per product with gallery, features, benefits, target audience, affiliate CTA.
- **Inputs**: `productId` route param (`src/app/products/[productId]/page.tsx:22`).
- **Outputs**: Product/Breadcrumb JSON-LD (`page.tsx:26-31`). **Note (actual)**: this route is currently **dynamically rendered** (`ƒ` in build) — it has **no** `generateStaticParams`, unlike `/blog/[slug]` which is SSG (`●`). See Gap G7.
- **Side effects**: GA4 `view_item` / affiliate `select_item`.
- **Success**: Affiliate link carries `rel="sponsored nofollow noopener noreferrer"`; canonical present; **no price** rendered (CTA = "See price on AliExpress").

### FR-3: Read blog buying-guides
- **What**: Blog index + dynamic per-article pages. Two article types: product-derived and editorial (custom HTML body + FAQ).
- **Inputs**: `slug` param → `getPost(slug)`; product-derived posts pull live product data (`src/app/blog/[slug]/page.tsx:89`).
- **Outputs**: Article page + Article/FAQ JSON-LD for GEO (`page.tsx:31-50`); canonical (`page.tsx:18`).
- **Success**: Each `blogPosts[].pid` maps to a real `productId`; no fabricated review quotes.

### FR-4: Converse with AI assistant "Ibrahim"
- **What**: Floating chat widget → streaming SSE backend grounded on the catalog; multilingual incl. Roman Urdu.
- **Inputs**: `message` (GET querystring or POST body, capped 1000 chars — `route.ts:38,194,251`) + conversation history.
- **Outputs**: `text/event-stream` token stream (`route.ts:233`); keyword product matcher recommends catalog items (`route.ts:162`).
- **Side effects**: Anthropic API token spend (Haiku primary, Sonnet fallback — `route.ts:10-11,30-32`).
- **Constraints**: Origin/Referer allowlist (`route.ts:37,47`), per-IP sliding-window rate limit (`route.ts:50`), honesty rules in system prompt (`route.ts:70`).
- **Success**: Refuses to invent prices/reviews; gracefully degrades when `ANTHROPIC_API_KEY` absent (`route.ts:198,271`).

### FR-5: Capture newsletter signup
- **What**: Email capture posts JSON to a server route which forwards to Formspree → owner Gmail.
- **Inputs**: `{ email, source }` (`src/components/NewsletterSignup.tsx` → `src/app/api/subscribe/route.ts:30`).
- **Outputs**: Forwarded `{ email, source, ts }` (`route.ts:8,47-50`); `SUBSCRIBE_WEBHOOK` env overrides default.
- **Success**: Owner receives the email; free-tier limit (50/mo) respected.

### FR-6: Submit contact form
- **What**: Contact form posts **client-side** to Web3Forms (free plan requires browser-origin submit).
- **Inputs**: name/email/message (`src/components/ContactForm.tsx`).
- **Constraint (locked)**: MUST stay client-side — a server POST returns "use client side" (`CLAUDE.md §5`).
- **Success**: Owner receives email; 250/mo free-tier respected.

### FR-7: Browse digital store (the only priced surface)
- **What**: Gumroad digital products *with* prices (`src/lib/digital.ts`, `src/app/digital-store/DigitalStoreClient.tsx`).
- **Success**: Prices shown here are correct and intentional — the single exception to the no-price rule.

### FR-8: Promotions / Shop-Now quick funnels
- **What**: `/promotions` (discount picks, no AliExpress prices) and `/shop-now` (flat affiliate link list).
- **Success**: No third-party tracking cookies (the Pexels hero video was removed — `ShopNowClient.tsx`).

### FR-9: Legal/compliance pages
- **What**: `/privacy`, `/terms`, `/affiliate-disclosure` + footer disclosure line.
- **Success**: FTC/ASA-accurate ("commission at no extra cost", ratings indicative).

---

## Non-Functional Requirements

### Performance
- Raw `<img>` with `loading="lazy" decoding="async"`; hero eager. `images.unoptimized:true` (`next.config.mjs:4`).
- **Decision**: keep raw `<img>`, re-compress instead of `next/image` (**ADR-0001**) — caps Lighthouse Performance ≈ 84 desktop. Accepted tradeoff.

### Accessibility
- **Target met**: Lighthouse Accessibility / Best-Practices / SEO = **100** across key pages.
- `accessibleText()` darkens accents to ≥ WCAG-AA contrast on light surfaces (`src/lib/colors.ts:1`).
- Icon-only buttons carry `aria-label`; mobile menu ARIA; tap-targets ≥ 44px.

### Security
- Site-wide headers: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (`next.config.mjs:13`). CSP intentionally deferred (**ADR-0002**) due to many third parties.
- Chat API hardening: Origin allowlist + per-IP rate limit + message cap (`route.ts:37-65`).
- Affiliate links: `rel="sponsored nofollow noopener noreferrer"` everywhere (Constitution).

### Reliability
- Chat model fallback (Haiku → Sonnet) on model-unavailable (`route.ts:30-32`).
- Graceful degradation when `ANTHROPIC_API_KEY` missing — friendly canned reply, no crash (`route.ts:198`).
- No DB/stateful infra to fail; fully static + two stateless API routes.

### Observability
- Google Analytics 4 (`G-984X818MPJ`) in `layout.tsx`; typed event helpers (`src/lib/analytics.ts`).
- **Gap**: no server-side logging/metrics/tracing on API routes (acceptable for scale; see Gaps).

### Compliance (supreme — enforced by `.specify/memory/constitution.md`)
1. **No AliExpress prices** anywhere (Gumroad digital = only exception).
2. **No fabricated social proof** (no fake testimonials/exact counts/"I tested 30 days").
3. **Honest FTC/ASA affiliate disclosure** + `rel="sponsored nofollow"`.
4. **Child-safe**, no misleading medical/results guarantees.

---

## System Constraints

### External Dependencies / Integrations
| Concern | Provider | Where | Limit |
|---|---|---|---|
| AI chat | Anthropic Claude (`@anthropic-ai/sdk`) | `api/chat/route.ts` | pay-per-token |
| Newsletter | Formspree | `api/subscribe/route.ts:47` | 50/mo |
| Contact | Web3Forms (client-side) | `ContactForm.tsx` | 250/mo |
| Analytics | GA4 | `layout.tsx` | — |
| Digital sales | Gumroad | `digital-store/`, `Footer.tsx` | — |
| Affiliate | AliExpress `s.click.aliexpress.com` | `data.ts` | — |
| Stock imagery | images.unsplash.com (allowlisted) | `next.config.mjs:3` | — |

### Data Formats
- Catalog/blog/digital are **TypeScript object arrays** (no DB) — `src/lib/{data,blog,digital}.ts`.
- API I/O is JSON; chat responses are SSE (`text/event-stream`).

### Deployment Context
- Vercel (Hobby), Node 24. **GitHub Actions is the sole deployer** (`.github/workflows/ci.yml`); Vercel git auto-deploy disabled via Ignored Build Step `exit 0`.
- **Commit-author gate**: author email must match a GitHub account or Vercel BLOCKS the deploy (`CLAUDE.md §9`).
- **Local-build gotcha**: repo path contains spaces/parens → local `next build` fails; build in a space-free copy. CI builds clean.

### Compliance Requirements
- FTC/ASA affiliate disclosure; child-safe marketing; no fabricated proof; no prices.

---

## Non-Goals & Out of Scope
- **No cart/checkout/payments** — all purchasing happens on AliExpress.
- **No database / user accounts / auth** — no persisted state, no login.
- **No server-side contact submit** — Web3Forms free plan is browser-only (locked).
- **No Meta/Facebook traffic** — owner account banned; off-limits.
- **No mirroring to the decoy sister repo** unless owner asks (`CLAUDE.md §1`).

---

## Known Gaps & Technical Debt
| # | Gap | Evidence | Impact | Recommendation |
|---|---|---|---|---|
| G1 | Performance capped (no `next/image`) | `next.config.mjs:4`, ADR-0001 | Desktop perf ≈ 84 | Optional `next/image` migration if 100 perf required |
| G2 | In-memory rate limiter not cross-instance | `route.ts:50` | Best-effort on serverless | Upstash Redis if abuse appears |
| G3 | No API-route logging/metrics | `api/*` | Blind to chat errors in prod | Add structured logs + Vercel analytics |
| G4 | CSP deferred | `next.config.mjs:7`, ADR-0002 | Weaker XSS posture | Ship CSP Report-Only → enforce after tuning |
| G5 | Legacy unused fields in data (`reviews`) | `data.ts` (`reviews` not rendered) | Confusion risk | Remove dead fields |
| G6 | Vercel token exposed in chat history | ops | Token compromise | Rotate token + revoke leaked PAT |
| G7 | Product detail route is dynamic, not SSG | build `ƒ /products/[productId]`; no `generateStaticParams` in `page.tsx` | Slower TTFB + per-request render cost vs blog (SSG) | Add `generateStaticParams` over `products[].productId` to pre-render (CLAUDE.md §11 also overstates this as static) |

---

## Success Criteria

### Functional
- [ ] Every product/blog/legal route returns 200 and renders (e2e `e2e/smoke.spec.ts`).
- [ ] All affiliate links carry `rel="sponsored nofollow"`.
- [ ] Product JSON-LD present with **no price** (Constitution I).
- [ ] Chat widget opens and streams; degrades gracefully without API key.

### Non-Functional
- [ ] Lighthouse Accessibility / Best-Practices / SEO = 100 on key pages.
- [ ] Security headers present on all routes.
- [ ] CI gate (lint → typecheck → build → e2e) green before any deploy.

## Acceptance Tests (mirror `e2e/smoke.spec.ts`)
- **T1 Home**: renders, brand title present, no app console errors.
- **T2 Affiliate compliance**: anchor `rel` contains `sponsored` + `nofollow`.
- **T3 No-price schema**: product page emits Product JSON-LD with no `price` value.
- **T4 Security headers**: `X-Frame-Options` etc. present.
- **T5 Chat opens**: widget launcher toggles panel.
- **T6 Key pages 200**: home/products/product/blog/contact.
- **T7 Brand assets**: favicon + og/apple assets served.
