# ADR-0001: Image Optimization via Re-Compression, Not next/image

> **Scope**: Rendering/performance strategy for product imagery on IBRAHIM'S SHOP.

- **Status:** Accepted
- **Date:** 2026-06-08
- **Feature:** 001-site-enhancement-360
- **Context:** The site ships ~13MB of mostly-JPEG product images via raw `<img>` tags with
  `images.unoptimized: true`. This hurts LCP/mobile Core Web Vitals. The obvious "best practice"
  fix is migrating to `next/image`, but that is a large, risky change across many components
  (ProductCard, ChatWidget, detail hero, lookbook) and the owner explicitly rejected it for this
  initiative.

## Decision

Optimize images by **re-compressing assets in place** (a dev-only `sharp` script:
resize ≤1200px, WebP ~q80, cache-bust suffix) while **keeping raw `<img>`** with
`loading="lazy" decoding="async"` and the existing `fallback` mechanism. `images.unoptimized:
true` stays. `next/image` migration is explicitly OUT OF SCOPE.

## Consequences

### Positive

- Large payload reduction (target ≥50%) with near-zero breakage risk.
- No component API churn; `fallback`-on-error behavior preserved.
- `sharp` stays a devDependency — not shipped to the runtime bundle.

### Negative

- No automatic responsive `srcset`/format negotiation that `next/image` would give.
- Manual re-run of the script needed when new images are added (documented convention).
- Leaves a known future upgrade (next/image) on the table.

## Alternatives Considered

- **Migrate to `next/image`** (remove `unoptimized`): best CWV, automatic srcset/AVIF — rejected:
  high blast radius across many components, owner-vetoed for this initiative, risk of broken
  layouts/hero behavior.
- **CDN image proxy / Vercel Image Optimization**: adds cost/coupling on Hobby plan; unnecessary
  for a one-time asset cleanup.

## References

- Feature Spec: specs/001-site-enhancement-360/spec.md (FR-014, SC-005)
- Implementation Plan: specs/001-site-enhancement-360/plan.md
- Related ADRs: ADR-0002
- Evaluator Evidence: history/prompts/001-site-enhancement-360/ (US4 tasks T026–T028)
