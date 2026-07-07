# Feature 003 — Shopify Studio (services page)

**Status**: In progress · **Date**: 2026-06-18 · **Owner**: Hafiz Naveed Uddin
**Governed by**: `.specify/memory/constitution.md` (supreme)

## Summary

Add a new top-level page **`/shopify-studio`** to IBRAHIM'S SHOP that markets the owner's *own*
Shopify store-building service business — **"Ibrahim Digital Solutions"** (Shopify Partner; Karachi,
Pakistan; serving US/UK/CA/UAE). The content is recreated natively from the owner's existing
services landing page (currently only on a protected Vercel preview URL) so it has no external
dependency. The page is cross-linked from every standard navigation surface, and the 24/7 chat
assistant "Ibrahim" learns to recommend the service.

These are the owner's **own services**, so — exactly like the Gumroad `/digital-store` — service
prices MAY be shown (the no-price rule in Constitution I applies to **AliExpress** products only).

## Problem / Motivation

The owner sells Shopify development services but has no presence for them on the main site. Adding a
polished, on-brand services page (and teaching the chatbot about it) turns existing site traffic and
the AI assistant into a lead source for the service business, in one cohesive deploy.

## User Stories

**US-1 — Prospect discovers the service.** As a visitor, I can reach a "Shopify Studio" page from
the navbar (More), footer, home page, and the chat widget, so I can learn the owner builds Shopify
stores. *Acceptance*: a link to `/shopify-studio` is present and working in Navbar (desktop More +
mobile menu), Footer navigation, home page, and the ChatWidget quick-links; the route returns 200.

**US-2 — Prospect evaluates services & pricing.** As a prospect, I can see the services offered, a
portfolio of example builds, transparent pricing tiers, and the working process, so I can judge fit.
*Acceptance*: page renders all sections (hero, 6 services, ≥4 portfolio items, 3 pricing tiers,
5-step process, why-me); service/tier prices are shown; no AliExpress products/prices appear here.

**US-3 — Prospect makes contact.** As an interested prospect, I can contact the owner via WhatsApp,
email, LinkedIn or Upwork, or open the AI assistant, so I can start a project. *Acceptance*: contact
CTAs are present; external links open in a new tab with `rel="noopener noreferrer"`; a CTA opens the
existing chat widget.

**US-4 — Chatbot recommends the service.** As a visitor asking the assistant about building a
Shopify/dropshipping store, migration, etc., I get a helpful answer that recommends Shopify Studio
and shares the `/shopify-studio` link. *Acceptance*: the chat system prompt contains the Shopify
Studio offering and a routing rule; an honesty-compliant reply links to the page.

**US-5 — Discoverable & accessible.** As a search engine / assistive-tech user, the page is
indexable and accessible. *Acceptance*: canonical metadata + `ProfessionalService` JSON-LD present;
listed in `sitemap.ts`; Lighthouse Accessibility/Best-Practices/SEO = 100; AA contrast via
`accessibleText()`.

## Functional Requirements

- **FR-1** New route `/shopify-studio` rendered as a server page (`page.tsx`) exporting `metadata`
  with `alternates.canonical = '/shopify-studio'`, delegating UI to a `'use client'`
  `ShopifyStudioClient.tsx` (established pattern).
- **FR-2** Page content sourced from a single typed module `src/lib/studio.ts` (services, portfolio,
  pricing tiers, process, why-me, contact, brand meta) — content-as-config convention.
- **FR-3** Sections: Hero, Services (6), Portfolio (4), Why-Me (4), Pricing (3 tiers, "Most Popular"
  on Standard), Process (5 steps), Contact. Stylish brand-gradient UI with hover/glow effects;
  Unsplash imagery + gradient mockups.
- **FR-4** Service & pricing values are displayed (own-services exception). A short honest line marks
  portfolio items as demo/example builds (no fabricated client testimonials presented as real).
- **FR-5** Cross-links added in: `Navbar.tsx` (desktop More + mobile), `Footer.tsx` (nav),
  `sitemap.ts`, home `page.tsx`, and `ChatWidget.tsx` quick-links.
- **FR-6** Chat backend `api/chat/route.ts` `SYSTEM_PROMPT` gains a "Shopify Studio Services" block
  + a routing rule to recommend it for store-build/Shopify/dropshipping/migration questions.
- **FR-7** `ProfessionalService` + `BreadcrumbList` JSON-LD emitted on the page (via a `seo.ts`
  helper, keeping the single-chokepoint convention).
- **FR-8** `e2e/smoke.spec.ts` extended to assert `/shopify-studio` returns 200 and renders.

## Non-Functional Requirements

- **Accessibility/SEO**: Lighthouse a11y/BP/SEO = 100; AA contrast for accent text; tap-targets ≥44px.
- **Performance**: raw `<img loading="lazy" decoding="async">` (ADR-0001); Unsplash allowlisted.
- **Security/Compliance**: external CTAs `rel="noopener noreferrer"` (NOT affiliate `rel`); no new
  secrets; reuse existing chat hardening.
- **Consistency**: reuse `accessibleText()`, the hover/glow card pattern, brand palette.

## Constitution Check

| Principle | Status |
|---|---|
| I — No AliExpress prices | ✅ Only own-service prices shown (documented exception, like Gumroad). No AliExpress product/price on this page. |
| II — No fabricated social proof | ✅ Portfolio = demo/example builds, honestly labelled; no invented client quotes. |
| III — Affiliate rel/link hygiene | ✅ N/A — not affiliate links; external CTAs use `rel="noopener noreferrer" target="_blank"`. |
| IV — Child-safe, honest marketing | ✅ Honest service descriptions; no guarantees. |
| V — Build & deploy integrity | ✅ Build must pass; commit author = owner Gmail; ship via gated pipeline. |
| VI — Verify-live | ✅ Verified on live URL after pipeline deploy. |
| VII — Spec-driven | ✅ This spec + plan + tasks + ADR-0005 + PHR. |
| VIII — Browser-verified | ✅ Playwright desktop+mobile verification. |

## Out of Scope

- Lead-capture form/CRM for the service (CTAs link to WhatsApp/Email/Upwork/LinkedIn only).
- Real client case studies (added post-launch by the owner).
- Mirroring to the decoy sister repo.

## Acceptance / Success Criteria

- [ ] `/shopify-studio` returns 200, renders all sections, no console errors (desktop + mobile).
- [ ] Link present & working in Navbar (More + mobile), Footer, home, ChatWidget, sitemap.
- [ ] External CTAs carry `rel="noopener noreferrer"` + `target="_blank"`.
- [ ] `ProfessionalService` JSON-LD present; canonical set.
- [ ] Chatbot recommends Shopify Studio for store-build queries (links to the page).
- [ ] Lighthouse a11y/BP/SEO = 100 on the new page.
- [ ] Ships through the gated CI/CD pipeline (green) and is live-verified.
