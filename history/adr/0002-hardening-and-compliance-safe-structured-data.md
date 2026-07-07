# ADR-0002: Hardening & Compliance-Safe Structured Data

> **Scope**: A cluster of small, related platform decisions for the 360 enhancement — how we add
> security headers, how we rate-limit the newsletter endpoint, and how we emit Product structured
> data without violating the no-price rule.

- **Status:** Accepted
- **Date:** 2026-06-08
- **Feature:** 001-site-enhancement-360
- **Context:** The site has no security headers, a silently-failing un-throttled `/api/subscribe`,
  and a thin Product JSON-LD. Standard fixes exist but several "obvious" upgrades (middleware-based
  CSP, Upstash rate-limiting, full Product `offers` with price) either exceed the locked scope or
  directly violate Constitution Principle I (no AliExpress prices).

## Decision

Three coupled decisions, applied together:

1. **Security headers via `next.config.mjs` `headers()`** (X-Frame-Options, X-Content-Type-Options
   nosniff, Referrer-Policy, Permissions-Policy) — NOT Next middleware. CSP is deferred (Report-Only
   at most) because the site loads several third parties (gtag, Anthropic, Web3Forms, Formspree,
   Gumroad) and an enforced policy needs live tuning.
2. **In-memory sliding-window rate limit reused from `api/chat/route.ts`** for `/api/subscribe`,
   plus logged (non-silent) error handling. Upstash/Redis is explicitly deferred.
3. **Product JSON-LD via a shared `seo.ts` builder that emits `aggregateRating` (from existing
   `rating`/`reviews`) + `brand` + BreadcrumbList, but whose `offers` contains ONLY `url` and
   `availability` — never a price/priceCurrency value.** This satisfies rich-results needs while
   honoring Constitution Principle I.

## Consequences

### Positive

- Headers ship with zero new dependencies and apply site-wide.
- Subscribe endpoint resists casual bot flooding and surfaces failures in logs.
- Product pages become rich-result eligible (stars, breadcrumb) with no price-rule regression.
- One shared `seo.ts` builder keeps layout + product page DRY and makes the no-price rule
  enforceable in one place.

### Negative

- `next.config` `headers()` is coarser than per-route middleware (acceptable here).
- In-memory limiter is best-effort across serverless instances (documented; Upstash is the future
  upgrade).
- Omitting price from `offers` means Google may show "price not available" — an accepted trade-off
  mandated by Principle I.

## Alternatives Considered

- **CSP enforced now / middleware-based headers**: rejected — needs live tuning across many third
  parties; risks breaking gtag/chat; out of scope.
- **Upstash/Redis rate limiting**: rejected for now — adds a paid dependency and setup; in-memory
  matches the existing chat-route pattern and the current scale.
- **Full Product `offers` with price**: rejected — violates Constitution Principle I (no AliExpress
  prices); prices change daily and are misleading.

## References

- Feature Spec: specs/001-site-enhancement-360/spec.md (FR-004/005/015/017, SC-003/006)
- Implementation Plan: specs/001-site-enhancement-360/plan.md (Constitution Check)
- Constitution: .specify/memory/constitution.md (Principles I, III)
- Related ADRs: ADR-0001
- Evaluator Evidence: history/prompts/001-site-enhancement-360/ (US2/US5 tasks)
