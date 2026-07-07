# Feature 004 — Cloudflare Pages Migration (Static Export)

**Status**: In progress · **Date**: 2026-07-07 · **Owner**: Hafiz Naveed Uddin
**Governed by**: `.specify/memory/constitution.md` (supreme)

## Summary

Migrate IBRAHIM'S SHOP off `*.vercel.app` onto a **custom `.com` domain hosted on
Cloudflare Pages**, deployed from a **new GitHub repository**. The motivation is
Pinterest reach: `vercel.app` is a low-trust shared subdomain and Vercel's free (Hobby)
plan disallows commercial/affiliate use. Cloudflare Pages allows commercial/affiliate
use, offers unlimited bandwidth on the free tier, and lets us claim the custom domain on
Pinterest (Rich Pins + verified source) — the single biggest reach lever available for
free.

Technical approach: convert the Next.js 14 app to a **fully static export**
(`output: 'export'`). The app is already export-ready — `generateStaticParams` exists for
both dynamic routes (`products/[productId]`, `blog/[slug]`) and images are already
`unoptimized`. The only blockers are the two server API routes (`/api/chat`,
`/api/subscribe`); per owner direction these dynamic features (chatbot + email subscribe)
are **deferred** to a later feature and are excluded from this build so the fully static
site can ship first.

## Problem / Motivation

- 30-day Pinterest analytics: 4,300 impressions but only **5 outbound clicks, 0 sales**.
- Root causes are multi-factor; the ~35% "domain trust" factor is fixable now for ~\$10/yr.
- `vercel.app` cannot be exclusively claimed on Pinterest and inherits shared-domain
  reputation; a custom `.com` unlocks claim + Rich Pins + spam-flag protection.
- Vercel Hobby free plan prohibits affiliate/commercial sites; Cloudflare Pages permits it.

## User Stories

**US-1 — Visitor loads the site on the custom domain (Priority: P1).**
As a visitor arriving from a Pinterest pin, I can open a fast, fully-rendered product page
on the new `.com` domain, so the destination looks trustworthy and loads instantly.
*Acceptance*: every route in the sitemap returns 200 as static HTML from Cloudflare Pages;
no page depends on a server function to render its primary content.

**US-2 — Owner deploys via a new repo without breaking compliance (Priority: P1).**
As the owner, I can push to a new GitHub repo and have Cloudflare build & deploy the static
export, so the site is live on a commercial-allowed host.
*Acceptance*: Cloudflare Pages builds `npm ci && npm run build` producing `out/`; deploy
succeeds; live URL served.

**US-3 — Deferred dynamic features degrade gracefully (Priority: P2).**
As a visitor, if I interact with the chat widget or subscribe form (temporarily disabled),
the UI must not error or appear broken.
*Acceptance*: ChatWidget + subscribe form are hidden or show a "coming soon" state; no
console errors; no dead POST to a missing route.

## Constitution Alignment

- **I. Honest Pricing** — unchanged; no AliExpress prices rendered. Static export preserves this.
- **III. Affiliate Transparency** — affiliate `rel="nofollow sponsored"` + disclosure preserved.
- **V. Build & Deploy Integrity Gate** — new CI must lint/typecheck/build before deploy.
- **VI. Verify-Live** — after deploy, verify live URL + key routes before "done".
- **VII. Spec-Driven Development** — this spec + plan + tasks + ADR-0006 precede code.
- **VIII. Browser-Verified UI/SEO** — verify rendered pages + meta on the live Cloudflare URL.

## Out of Scope (Deferred)

- `/api/chat` (Anthropic chatbot) and `/api/subscribe` (email) — re-introduced in a later
  feature via Cloudflare Pages Functions / Workers once the static base is live.
- Any product/content changes, new product hunting, Etsy integration — separate tasks.

## Success Criteria

1. `npm run build` outputs a static `out/` with all product & blog pages pre-rendered.
2. No `/api/*` route required at runtime; no SSR-only feature blocks the build.
3. Site deploys on Cloudflare Pages and serves on the custom `.com`.
4. Compliance invariants (no price, affiliate rel, security headers via `_headers`) intact.
5. Pinterest can claim the domain (verification meta/DNS available).
