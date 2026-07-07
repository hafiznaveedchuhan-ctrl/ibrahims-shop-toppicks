<!--
SYNC IMPACT REPORT
Version change: (none) → 1.0.0
Rationale: Initial ratification. Constitution was previously an empty file; this is the
first governing version (MAJOR baseline).

Principles defined (8):
  I.   Honest Pricing (No AliExpress Prices)
  II.  No Fabricated Social Proof
  III. Affiliate Transparency & Link Hygiene (FTC/ASA)
  IV.  Child-Safe, Honest Marketing
  V.   Build & Deploy Integrity Gate
  VI.  Verify-Live (Push Is Not Done)
  VII. Spec-Driven Development
  VIII.Browser-Verified UI/SEO

Added sections: Core Principles; Additional Constraints (Tech & Compliance Guardrails);
Development Workflow & Quality Gates; Governance.

Removed sections: none.

Templates / docs reviewed for alignment:
  ✅ .specify/templates/plan-template.md   — "Constitution Check" gate present (line 30); compatible.
  ✅ .specify/templates/spec-template.md    — no constitution coupling required; compatible.
  ✅ .specify/templates/tasks-template.md   — phase/category model compatible; compliance tasks map cleanly.
  ✅ .specify/templates/adr-template.md      — used by sp.adr; no change needed.
  ✅ CLAUDE.md §7, §9, §13                    — source of principles; cross-referenced, consistent.

Deferred TODOs: none. RATIFICATION_DATE set to first-fill date (2026-06-08).
-->

# IBRAHIM'S SHOP Constitution

IBRAHIM'S SHOP is an AliExpress **affiliate** website (Next.js 14, App Router). It curates and
reviews products and links out to AliExpress for commission. It does **not** sell or ship physical
goods itself. This constitution is the supreme governing document for all specs, plans, tasks,
ADRs, and implementation work. Where any artifact conflicts with this document, this document wins.

## Core Principles

### I. Honest Pricing (No AliExpress Prices)

AliExpress product prices MUST NEVER be rendered anywhere in the UI. Prices change daily with
coupons and regional offers, so any static price is misleading. The `product.price` field MAY
exist in data but MUST NOT reach the DOM. Affiliate CTAs MUST send users to AliExpress to see the
live price (e.g. "See price on AliExpress →", "Check Price & Buy on AliExpress"). The **only**
place prices MAY be shown is the `/digital-store` Gumroad digital products, which the project
sells directly.

**Rationale:** Honest pricing protects the user and keeps the site compliant; stale prices erode
trust and create liability.

### II. No Fabricated Social Proof

The project MUST NOT invent named testimonials, exact review counts, "I personally tested it for N
days" first-person claims, or any social proof that did not happen. Ratings MUST be presented as
"{rating} on AliExpress" with an *indicative — verify on AliExpress* disclaimer. The `reviews`
count and legacy `testimonials` data MUST NOT be rendered as if they were the project's own
verified results. The `/reviews` page MUST point users to real AliExpress reviews, not invented
quotes.

**Rationale:** Fabricated proof is deceptive, violates FTC/ASA rules, and destroys credibility.

### III. Affiliate Transparency & Link Hygiene (FTC/ASA)

Affiliate disclosure MUST be honest, visible, and accurate ("we earn a commission at no extra cost
to you"; ratings indicative). The footer disclosure line and `/affiliate-disclosure` page MUST
stay accurate. **Every** outbound affiliate `<a>` (AliExpress links) MUST carry
`rel="sponsored nofollow noopener noreferrer"` and `target="_blank"`. Own-product links (Gumroad)
are not affiliate links and are exempt from `sponsored`/`nofollow` but keep `noopener noreferrer`.

**Rationale:** Required by FTC/ASA and Google's link-attribution policy; protects rankings and the
affiliate account.

### IV. Child-Safe, Honest Marketing

Marketing copy MUST be child-safe and free of misleading medical or guaranteed-results claims
(no "cures", "guaranteed weight loss in N days", etc.). Benefit copy MUST be truthful and avoid
implying outcomes that are not assured.

**Rationale:** Audience spans worldwide markets; deceptive or unsafe claims are unethical and
non-compliant.

### V. Build & Deploy Integrity Gate

`npm run build` MUST pass locally before any commit. Commits intended for deploy MUST use author
email `hafiznaveedchuhan@gmail.com` and name `hafiznaveedchuhan-ctrl` — Vercel BLOCKS deployments
whose commit email does not match a GitHub account (shows `BLOCKED` with empty build logs; this is
NOT a code error). A blocked commit MUST be fixed by amending the author and force-pushing.

**Rationale:** A green build and a matching commit email are the two hard gates between work and a
live, non-blocked deployment.

### VI. Verify-Live (Push Is Not Done)

A task is NOT complete on push alone. After deploy, the change MUST be verified on the live URL
(the deployment is `READY` **and** the live site reflects the change, e.g. via curl/browser).

**Rationale:** Deploys can block, queue, or cache; only a live check proves the user-facing result.

### VII. Spec-Driven Development

No feature or non-trivial enhancement MAY be implemented without first producing, in order: a
`spec.md` (via `sp.specify`), a `plan.md`, and a `tasks.md` (via `sp.tasks`), all governed by this
constitution. Material decisions MUST be captured as ADRs (`sp.adr`) and each implementation
prompt recorded as a PHR (`sp.phr`). Trivial fixes (typo, single-line copy) are exempt.

**Rationale:** Traceable, governed change beats ad-hoc edits; it is the owner's explicit working
preference.

### VIII. Browser-Verified UI/SEO

Any change affecting UI, SEO metadata, structured data, or analytics MUST be verified in a real
browser using Playwright (`browsing-with-playwright`): navigate the edited page, screenshot,
inspect `rel` attributes, JSON-LD, and GA4 events, and check both mobile and desktop viewports.

**Rationale:** Static review misses hydration, render, and tracking failures; browser truth is the
only acceptance evidence for user-facing work.

## Additional Constraints (Tech & Compliance Guardrails)

- **Stack:** Next.js 14.2.3 (App Router), React 18, TypeScript 5 (strict), Tailwind 3.4,
  lucide-react. Server components by default; `'use client'` only for interactive components.
- **Images:** Raw `<img>` with `loading="lazy" decoding="async"` is the chosen approach.
  `next/image` migration is explicitly OUT OF SCOPE; optimization is done by re-compressing
  assets (WebP/AVIF, ~q80, ≤1200px). `images.unoptimized: true` stays.
- **Single source of truth:** the 19 products live in `src/lib/data.ts`; blog posts in
  `src/lib/blog.ts` (`pid` MUST match a product `productId`).
- **Secrets:** API keys (e.g. `ANTHROPIC_API_KEY`) MUST come from environment variables, never
  committed. `.env` files MUST be git-ignored.
- **Chat API:** `/api/chat` MUST keep its Origin/Referer allowlist, per-IP rate limit, and message
  size cap to prevent key/cost abuse.
- **No new external dependency** may be added to satisfy a guardrail that an existing in-repo
  pattern already covers (e.g. reuse the chat route's rate-limit pattern).

## Development Workflow & Quality Gates

1. **Constitution Check** (in `plan.md`): every plan MUST assert compliance with Principles I–VIII;
   any deviation MUST be justified in the plan's Complexity/Deviation section or the plan is rejected.
2. **Spec → Plan → Tasks → ADR → Implement → PHR**: the mandatory order for non-trivial work.
3. **Quality gates before "done":** (a) `npm run build` passes; (b) Playwright browser verification
   for UI/SEO; (c) live-URL verification after deploy; (d) PHR recorded.
4. **Reviews:** prefer honest critique over flattery; replies short and point-to-point
   (Roman Urdu + English).

## Governance

This constitution supersedes ad-hoc practices. It is the authority referenced by `sp.specify`,
`sp.plan`/plan step, `sp.tasks`, `sp.analyze`, `sp.adr`, and `sp.implement`.

- **Amendment procedure:** Changes are proposed via an ADR (`sp.adr`) describing the principle
  impact, then applied here with a version bump and a Sync Impact Report. CLAUDE.md §7/§13 MUST be
  kept consistent with any amendment.
- **Versioning policy (semver):**
  - **MAJOR** — backward-incompatible governance change: a principle removed or redefined.
  - **MINOR** — a new principle/section added or materially expanded guidance.
  - **PATCH** — clarifications, wording, typo fixes, non-semantic refinements.
- **Compliance review:** Every `plan.md` performs a Constitution Check. Any code review or PR that
  introduces an AliExpress price, fabricated social proof, a missing affiliate `rel`, or an
  unverified UI/SEO change MUST be rejected until corrected.

**Version**: 1.0.0 | **Ratified**: 2026-06-08 | **Last Amended**: 2026-06-08
