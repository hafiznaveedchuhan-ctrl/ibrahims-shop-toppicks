# IBRAHIM'S SHOP — Reusable Intelligence

**Version**: 1.0 (Extracted from Codebase)
**Date**: 2026-06-09

Patterns, decisions, and expertise embedded in this codebase worth preserving and reapplying to
future **affiliate / content / compliance-sensitive** front ends.

---

## Extracted Skills

### Skill 1: Compliance-as-Invariant (encode the rule in code, not docs)

**Persona**: You are an engineer on a regulated/affiliate site where a single rendered price or fake
review is a legal/brand violation — so you make violations *structurally impossible*, not just
"remembered."

**Questions to ask**:
- Which content rules are non-negotiable (FTC/ASA, no-price, child-safe)?
- Can I encode each rule where the data is *produced*, so no caller can break it?
- Does my test suite assert the *absence* of the forbidden thing, not just presence of the good?

**Principles**:
- **Single chokepoint**: build JSON-LD/CTAs through one helper that cannot emit the forbidden field.
- **Negative tests**: e2e asserts "no `price` in Product schema", "`rel` contains sponsored+nofollow".
- **Constitution supremacy**: a written constitution governs; code references it; PRs reject conflicts.

**Pattern** (from `src/lib/seo.ts:44-68`):
```ts
// CONSTITUTION I: productLd MUST NOT emit any price value.
export function productLd(p: ProductLike) {
  return {
    '@type': 'Product',
    brand: { '@type': 'Brand', name: 'AliExpress' },
    url: `${SITE}/products/${p.productId}`,
    // aggregateRating from EXISTING marketplace data only
    offers: { '@type': 'Offer', /* url + availability — NEVER price/priceCurrency */ },
  }
}
```
**Apply to**: any affiliate/medical/finance/child-facing site. **Avoid when**: you control the price (then schema *should* include it).

---

### Skill 2: Honest AI Assistant Grounding (LLM that refuses to fabricate)

**Persona**: You are wiring an LLM into a brand surface where hallucinated prices/reviews are a
liability; the model must stay on-catalog, honest, and cheap for 24/7 use.

**Questions to ask**:
- What is the ground-truth context (catalog) the model may speak about?
- Which fabrications are forbidden (prices, exact review counts, medical claims)?
- What's the cheapest model that's good enough — and the fallback if it's unavailable?
- How do I keep multilingual replies in a consistent script (e.g. Roman Urdu in Latin)?

**Principles**:
- **Ground, don't free-associate**: inject a keyword-matched subset of real catalog items into context (`route.ts:162`).
- **Honesty rules in the system prompt** (`route.ts:70`): never invent price/reviews; point to the marketplace.
- **Cheap-primary + quality-fallback** (`route.ts:10-11,30-32`): `claude-haiku-4-5` → `claude-sonnet-4-6` on model-unavailable.
- **Degrade, never 500** (`route.ts:198`): missing key → friendly canned reply.

**Apply to**: product-advisor / support bots grounded on a known catalog.

---

### Skill 3: Cost/Abuse Hardening for a Public LLM Endpoint

**Persona**: You exposed a pay-per-token API to the open internet and must prevent credit-drain and abuse.

**Questions to ask**:
- Who is allowed to call this (which origins)? What's a sane per-IP rate?
- What's the max input I will ever process? What happens past it?
- Is my limiter correct under serverless (multi-instance) reality?

**Principles** (from `src/app/api/chat/route.ts:37-65,191`):
- **Origin/Referer allowlist** (`ALLOWED_HOSTS`) — reject off-site callers.
- **Per-IP sliding-window rate limit** (15/min) — best-effort in-memory; note it's not cross-instance (upgrade: Upstash Redis).
- **Hard input cap** (`MAX_MSG=1000`) applied to both GET and POST.
- **Guard before spend**: all checks run *before* any Anthropic call.

**Apply to**: any public endpoint that costs money per request.

---

### Skill 4: Derived Accessible Color System (AA from brand accents)

**Persona**: You have per-item brand accent colors that look great but fail WCAG contrast as text on light surfaces.

**Questions to ask**:
- Is this accent used as text/icon (needs ≥4.5:1) or large/decorative (≥3:1)?
- Can I derive a compliant variant instead of hand-picking dozens of colors?

**Principle/Pattern** (from `src/lib/colors.ts`): `accessibleText(hex, large)` multiplies the accent
toward darker until contrast-on-white clears the target (≈5.1 small / 3.5 large to leave margin on
tinted backgrounds). Apply at render for accent text/badges (`ProductDetail.tsx`, `contact/page.tsx`).
**Apply to**: themeable UIs with user/brand colors that must stay accessible.

---

### Skill 5: Gated Deploy with Single-Deployer Discipline

**Persona**: You want broken code to never reach prod, and exactly one system to own deploys.

**Principles** (from `.github/workflows/ci.yml`, ADR-0003):
- **Gate**: `lint → typecheck → build → e2e`; `deploy needs:[quality,e2e]`.
- **One deployer**: CI deploys via `vercel deploy --prebuilt`; disable the platform's own git auto-deploy (Ignored Build Step `exit 0`) so they don't race.
- **Secrets via API**: set CI secrets through the provider API with libsodium sealed-box encryption (no plaintext, no UI needed).
- **Verify the source**: confirm the live deployment's `source=cli` (CI) while `source=git` is CANCELED.
**Apply to**: any repo where a managed-platform auto-deploy coexists with a CI pipeline.

---

## Architecture Decision Records (in-repo — `history/adr/`)

### ADR-0001 — Image optimization via re-compression, not `next/image`
- **Decision**: keep raw `<img>` + `images.unoptimized:true`; compress assets with `sharp`.
- **Evidence**: `next.config.mjs:4`; `@next/next/no-img-element` rule disabled in `.eslintrc.json`.
- **Consequence**: simpler, but Lighthouse Performance capped ≈ 84 desktop. **Revisit** if 100 perf required.

### ADR-0002 — Hardening + compliance-safe structured data
- **Decision**: ship 4 security headers now; **defer CSP** (Report-Only at most) due to many third
  parties (gtag, Anthropic, Web3Forms, Formspree, Gumroad). JSON-LD carries no price.
- **Evidence**: `next.config.mjs:7-22`, `src/lib/seo.ts:3`.

### ADR-0003 — Gated CI/CD pipeline + single-deployer model
- **Decision**: GitHub Actions is the sole deployer; Vercel git auto-deploy disabled. Break-glass:
  `vercel deploy --prod` from a space-free copy, always reconciled with a git push.
- **Evidence**: `ci.yml`; verified push `25664cd` → CI `source=cli` READY, git deploy CANCELED.

### ADR-0004 — Logo/favicon + accessible color system
- **Decision**: SVG "IS" badge logo (fixed 40px) + `icon.svg` favicon + regenerated og/apple assets;
  `accessibleText()` AA colors; footer-scoped fix for the global slate `!important` hack.
- **Evidence**: `Navbar.tsx`, `src/app/icon.svg`, `src/lib/colors.ts`, `globals.css`.

---

## Code Patterns & Conventions
- **Content-as-typed-config**: all catalog/blog/digital content in `src/lib/*.ts`; pages are pure views. Benefit: edit copy without touching layout; trivially testable.
- **Server-by-default, client-island opt-in**: only `Navbar/ChatWidget/ContactForm/NewsletterSignup` + `*Client.tsx` grids are `'use client'`. Benefit: minimal JS, fast SEO pages.
- **Cross-reference integrity**: `blog.ts.pid` must equal a `data.ts.productId` — a convention worth a build-time assert.
- **Affiliate links always** `rel="sponsored nofollow noopener noreferrer"`.

---

## Lessons Learned

**Worked well**
- Encoding compliance as code invariants (no-price helper) — impossible to regress.
- No-DB content modules — zero infra, instant static pages, great SEO.
- Cheap-primary LLM + fallback + graceful no-key — robust 24/7 chat at low cost.

**Could improve**
- Cross-instance rate limiting (G2), API observability (G3), CSP enforcement (G4).
- Prune dead data fields (`reviews`) to remove "is this real?" ambiguity (G5).

**Avoid in future**
- Global `!important` color hacks (`globals.css`) — they broke dark surfaces; scope styles instead.
- Repo paths with spaces/parens — break local `next build`; keep paths clean.
- Tokens in chat/logs — rotate immediately; store only as encrypted CI secrets (G6).

---

## Reusability Assessment
**As-is portable**: `colors.ts accessibleText`, the chat hardening trio (allowlist+ratelimit+cap),
the no-price JSON-LD invariant pattern, the gated single-deployer CI shape.
**Generalize into skills**: Skills 1–5 above.
**Domain-specific (not reusable)**: the 19-product catalog, blog copy, Gumroad/AliExpress specifics.
