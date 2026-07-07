# IBRAHIM'S SHOP — Reverse-Engineered Task Breakdown

**Version**: 1.0 (Reverse Engineered)
**Date**: 2026-06-09

How to rebuild this system from scratch using `spec.md` + `plan.md`. Tasks are dependency-ordered;
each carries a file path and a verify step. **Estimated**: ~1–2 weeks, single developer.

---

## Phase 1 — Project & Tooling Foundation
**Deps**: none

### T1.1 Scaffold
- [ ] `create-next-app` (App Router, TS, Tailwind), Node 24. → `package.json`, `src/app/`
- [ ] Add scripts: `dev/build/start/lint/typecheck/test:e2e`. **Verify**: all run.
- [ ] Add `.eslintrc.json` (`extends next/core-web-vitals`; `@next/next/no-img-element: off` per ADR-0001). **Verify**: `next lint` is non-interactive.

### T1.2 Config & headers
- [ ] `next.config.mjs`: `images.unoptimized:true`, allow `images.unsplash.com`, security `headers()` (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy). **Verify**: `curl -I` shows headers.

### T1.3 Governance scaffold
- [ ] `.specify/` constitution (no prices, no fabricated proof, FTC `rel`, child-safe). **Verify**: constitution file present + referenced by CLAUDE.md.

---

## Phase 2 — Domain Data (no DB)
**Deps**: Phase 1

### T2.1 Catalog
- [ ] `src/lib/data.ts`: `products[]` (id, name, tagline, badge, rating, `priceNote`, `affiliateLink`, `productId`, features, benefits, images, accent…) + `SOCIAL_LINKS`. **Rule**: keep `price` field but never render it. **Verify**: typecheck.

### T2.2 Blog
- [ ] `src/lib/blog.ts`: `blogPosts[]` + `getPost(slug)`; each `pid` equals a real `productId`; support editorial posts (`body` + `faq`). **Verify**: every `pid` resolves.

### T2.3 Digital store
- [ ] `src/lib/digital.ts`: Gumroad products **with** prices (only priced surface). **Verify**: prices render only here.

### T2.4 Derivation helpers
- [ ] `src/lib/seo.ts`: `productLd`/`organizationLd`/`breadcrumbLd`, `SITE`; **invariant: `offers` carries url+availability only, never a price value**. **Verify**: JSON-LD has no `price`.
- [ ] `src/lib/colors.ts`: `accessibleText(hex, large)` darkens to ≥ AA contrast on white. **Verify**: unit-check contrast ≥ 4.5 (small)/3:1 (large).
- [ ] `src/lib/analytics.ts`: typed GA4 event helpers. **Verify**: typecheck.

---

## Phase 3 — Pages & SEO
**Deps**: Phase 2

### T3.1 Layout & global
- [ ] `src/app/layout.tsx`: fonts (`display:swap`), GA4 (`G-984X818MPJ`), Navbar/Footer, skip-link.
- [ ] `src/app/globals.css` (avoid the global slate `!important` hack on dark surfaces — scope to footer).
- [ ] `src/app/icon.svg` favicon; `scripts/gen-brand-assets.mjs` → og/apple PNG via `sharp`.

### T3.2 Catalog pages
- [ ] Home `page.tsx` (hero, product cards, trust, newsletter, CTA).
- [ ] `/products` + `ProductsClient.tsx` grid (carousel arrows need `aria-label`).
- [ ] `/products/[productId]` + `ProductDetail.tsx`: metadata + **canonical**, Product/Breadcrumb JSON-LD, badge color via `accessibleText`. **Verify**: no price; `rel="sponsored nofollow"`. **Note**: current code has NO `generateStaticParams` here → route renders dynamically (`ƒ`). To match blog (SSG) and fix Gap G7, add `generateStaticParams()` returning `products.map(p => ({ productId: p.productId }))`.

### T3.3 Blog pages
- [ ] `/blog` index + `/blog/[slug]` (product-derived + editorial); Article/FAQ JSON-LD; canonical. **Verify**: no fabricated review quotes.

### T3.4 Funnels & legal
- [ ] `/promotions`, `/shop-now` (no third-party cookies — no external video), `/digital-store` (priced), `/lookbook`, `/reviews` (points to AliExpress, no fake quotes), `/about`, `/privacy`, `/terms`, `/affiliate-disclosure`.
- [ ] `sitemap.ts` + `robots.ts` (single source; remove any static shadow). **Verify**: 15 routes 200.

---

## Phase 4 — Interactive Islands
**Deps**: Phase 3

### T4.1 Navbar/Footer
- [ ] `Navbar.tsx` (SVG "IS" badge logo fixed 40px; mobile menu ARIA: `aria-label/expanded/controls`).
- [ ] `Footer.tsx` (legal links, social incl. YouTube, disclosure; dark-surface text contrast AA).

### T4.2 Lead capture
- [ ] `NewsletterSignup.tsx` → POST `/api/subscribe`.
- [ ] `ContactForm.tsx` → **client-side** POST to Web3Forms (do NOT server-route). **Verify**: owner receives email.

### T4.3 Chat widget
- [ ] `ChatWidget.tsx`: brand-gradient UI, streaming SSE consumer, conversation history.

---

## Phase 5 — API Routes
**Deps**: Phase 2 (data), Phase 4 (clients)

### T5.1 Chat backend `api/chat/route.ts`
- [ ] Anthropic streaming (`MODEL='claude-haiku-4-5'`, `FALLBACK_MODEL='claude-sonnet-4-6'`).
- [ ] Keyword product matcher over catalog; honesty system prompt (no prices/reviews, Roman Urdu Latin script).
- [ ] **Hardening**: `ALLOWED_HOSTS` origin/referer check, per-IP sliding-window rate limit, `MAX_MSG=1000` cap.
- [ ] Graceful no-key + model-fallback paths. **Verify**: e2e chat opens; no-key returns friendly reply not 500.

### T5.2 Subscribe backend `api/subscribe/route.ts`
- [ ] POST → forward `{email,source,ts}` to `SUBSCRIBE_WEBHOOK || Formspree`. **Verify**: owner receives.

---

## Phase 6 — Testing & Quality Gate
**Deps**: Phases 3–5

### T6.1 Playwright e2e (`e2e/smoke.spec.ts`, `playwright.config.ts`)
- [ ] webServer `next start`; chromium + mobile projects.
- [ ] Tests: home renders/no console errors; affiliate `rel`; **Product JSON-LD no price**; security headers; chat opens; key pages 200; brand assets served. **Verify**: 14/14 pass.

### T6.2 Accessibility/SEO
- [ ] Lighthouse a11y/BP/SEO = 100 on key pages; fix contrast via `accessibleText`, tap-targets, canonical. **Verify**: scores.

---

## Phase 7 — CI/CD & Deploy
**Deps**: Phase 6

### T7.1 Gated pipeline `.github/workflows/ci.yml`
- [ ] Jobs: `quality` (lint→typecheck→build), `e2e` (playwright), `deploy` `needs:[quality,e2e]` (Vercel `--prebuilt`). **Verify**: red on any failure.

### T7.2 Single-deployer model (ADR-0003)
- [ ] GitHub secrets `VERCEL_TOKEN`/`VERCEL_ORG_ID`/`VERCEL_PROJECT_ID`.
- [ ] Disable Vercel git auto-deploy (Ignored Build Step `exit 0`). **Verify**: Actions deploy = `source=cli` READY; git deploy CANCELED.
- [ ] Commit author = a real GitHub-linked email (Vercel block gate). **Verify**: deploy not BLOCKED.

---

## Phase 8 — Hardening Backlog (Gaps)
- [ ] G2 Upstash Redis cross-instance rate limit.
- [ ] G3 structured logging/metrics on API routes.
- [ ] G4 CSP Report-Only → enforce (ADR-0002).
- [ ] G5 prune dead `reviews` field.
- [ ] G6 rotate exposed Vercel token + revoke leaked PAT.
- [ ] G1 (optional) `next/image` migration for Performance = 100.
