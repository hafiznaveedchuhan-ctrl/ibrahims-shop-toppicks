# ADR-0004: Logo/Favicon System + Accessible Colour Derivation

> **Scope**: Brand mark, favicon/PWA assets, and WCAG-AA text colour for IBRAHIM'S SHOP.

- **Status:** Accepted
- **Date:** 2026-06-08
- **Feature:** 002-cicd-ui-logo
- **Context:** The brand mark was a CSS-animated 3D "coin" (`ib-coin`) — heavy CSS, not a
  crisp reusable asset, and there was **no favicon** and no logo-derived OG/apple icons.
  Separately, a Lighthouse a11y audit found widespread `color-contrast` failures: many
  per-product `accent` colours (rose, violet, amber, sky, emerald…) sit below 4.5:1 as small
  text on white, and a blunt global hack in `globals.css`
  (`.text-slate-100,.text-slate-200,.text-slate-300{color:#334155!important}`) forced light
  slate utilities dark **everywhere**, rendering the dark footer's text near-invisible
  (dark-on-dark, ~1.4:1).

## Decision

1. **Logo:** replace the coin with an inline **SVG "IS" Badge** (rounded-square, brand
   gradient purple→rose→gold) in `Navbar.tsx`, fixed 40px so navbar height never shifts.
   Remove the obsolete coin CSS.
2. **Favicon/PWA:** add `src/app/icon.svg` (Next.js auto-serves as favicon) and regenerate
   `public/og-image.png` (1200×630) + `public/apple-touch-icon.png` (180×180) from the Badge
   via `scripts/gen-brand-assets.mjs` (sharp).
3. **Accessible accent text:** add `src/lib/colors.ts` `accessibleText(hex, large?)` — darkens
   an accent at render time until it clears AA (5.1 small / 3.5 large target, margin for the
   faint `accentLight` tint), used **only** for accent text-on-light; the bright `accent` stays
   for fills/borders/icons.
4. **Dark-surface fix:** keep the existing global slate override (light pages depend on it) but
   add a **higher-specificity, footer-scoped** rule that restores Tailwind's light slate shades
   inside `<footer>`; on other dark pages (promotions) use arbitrary `text-[#94a3b8]` to bypass
   the override.

## Consequences

### Positive
- Crisp, reusable brand mark; favicon + matching OG/apple assets across the site.
- Live production Lighthouse: **Accessibility / Best-Practices / SEO = 100** (desktop);
  `color-contrast` and `button-name` PASS.
- `accessibleText` is hue-preserving and self-correcting — no 19× hand-tuned text shades.

### Negative
- The global `.text-slate-*{!important}` hack remains (a smell); dark surfaces must opt out
  via footer-scope or arbitrary classes. Proper fix (remove hack, fix light-page misuse of
  light slate shades) is deferred — larger blast radius across ProductDetail/ContactForm/blog.
- Performance is unaffected by this ADR; mobile/perf remains capped by ADR-0001 (raw `<img>`).

## Alternatives Considered
- **Keep coin / external favicon generator**: coin isn't a reusable asset; external generators
  add tooling. Rejected — inline SVG + sharp script is self-contained.
- **Remove the global slate `!important` hack outright**: cleanest long-term, but re-breaks
  light pages that (mis)use `text-slate-300` expecting it to render dark. Deferred to a
  dedicated refactor.
- **Per-product `accentText` field in data.ts (19×)**: data duplication vs. one pure function.
  Rejected in favour of `accessibleText`.

## References
- Feature Spec: specs/002-cicd-ui-logo/spec.md
- Files: `src/components/Navbar.tsx`, `src/app/icon.svg`, `src/lib/colors.ts`,
  `src/app/globals.css`, `src/components/Footer.tsx`, `scripts/gen-brand-assets.mjs`
- Related ADRs: ADR-0001 (raw `<img>` perf ceiling)
- Constitution: II (no fabricated proof — removed "50,000+ customers" + "19" count en route)
