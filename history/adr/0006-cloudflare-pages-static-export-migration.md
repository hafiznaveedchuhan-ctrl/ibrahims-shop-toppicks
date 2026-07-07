# ADR-0006: Migrate to Cloudflare Pages via Static Export

> **Scope**: Hosting platform + build model for IBRAHIM'S SHOP (supersedes the Vercel
> deploy half of ADR-0003).

- **Status:** Accepted
- **Date:** 2026-07-07
- **Feature:** 004-cloudflare-migration
- **Context:** The site runs on `aliexpress-toppicks.vercel.app`. Two problems: (1) Pinterest
  gives low reach to `*.vercel.app` (shared, unclaimable subdomain) — 30-day analytics showed
  4,300 impressions but only 5 outbound clicks and 0 sales; (2) Vercel's free **Hobby** plan
  prohibits commercial/affiliate use, so staying free is a terms violation. The owner wants a
  custom `.com` on a commercial-allowed free host, deployed from a new GitHub repo, with the
  chatbot + subscribe features **deferred**.

## Decision

Host on **Cloudflare Pages** (free tier: commercial/affiliate allowed, unlimited bandwidth) and
build the Next.js 14 app as a **fully static export** (`output: 'export'`), deployed from a **new
GitHub repository** via Cloudflare's Git integration.

- **Framework/build:** Next.js 14 App Router, `output: 'export'` → static `out/`.
- **Static-readiness (already present):** `generateStaticParams` exists for `products/[productId]`
  and `blog/[slug]`; `images.unoptimized: true` already set.
- **Deferred dynamic routes:** `/api/chat` (Anthropic) and `/api/subscribe` (email) are moved to
  `deferred/api/**` and excluded from the build; re-introduced later (Feature 005) via Cloudflare
  Pages Functions/Workers. ChatWidget + subscribe UI degrade gracefully meanwhile.
- **Headers:** `next.config` `headers()` does not run for static export; security headers ported to
  a Cloudflare `public/_headers` file.
- **Deploy ownership:** Cloudflare Pages Git integration becomes the single deployer, **superseding
  the Vercel `deploy` job of ADR-0003**. Lint/typecheck/build gate is retained.

## Consequences

### Positive
- Custom `.com` unlocks Pinterest **domain claim + Rich Pins + verified-source boost** — the
  largest free reach lever (~35% factor).
- Commercial/affiliate use is permitted (unlike Vercel Hobby); unlimited bandwidth on free tier.
- Fully static = fastest TTFB from edge CDN, no server runtime cost or cold starts.
- Compliance invariants (no-price, affiliate `rel`, headers) preserved.

### Negative
- Chatbot + subscribe are temporarily unavailable until re-added on Workers/Functions.
- `pages.dev` is itself a shared subdomain (same trust class as vercel.app); the **custom domain**
  is the real fix — pages.dev is only an interim target.
- `next.config` header/image behaviors differ under export (mitigated via `_headers` + `unoptimized`).

## Alternatives Considered
- **`@cloudflare/next-on-pages` adapter (keep SSR + API routes):** supports full Next.js on Pages,
  but requires edge-runtime refactors of the two API routes (the Anthropic SDK route especially) —
  exactly the chatbot work the owner chose to defer. More moving parts for the first migration. Rejected for now.
- **Stay on Vercel + upgrade to Pro ($20/mo):** fixes the commercial-terms issue but not the
  `vercel.app` trust issue and costs money the owner wants to avoid. Rejected.
- **Netlify / GitHub Pages:** viable static hosts, but Cloudflare MCP is already connected and CF
  offers unlimited bandwidth + integrated DNS for the custom domain. Rejected for cohesion.

## References
- Feature Spec: specs/004-cloudflare-migration/spec.md
- Plan: specs/004-cloudflare-migration/plan.md
- Tasks: specs/004-cloudflare-migration/tasks.md
- Supersedes: ADR-0003 (Vercel deploy job) — deploy ownership moves to Cloudflare Pages
- Related: ADR-0001 (unoptimized images), ADR-0002 (headers/structured data)
