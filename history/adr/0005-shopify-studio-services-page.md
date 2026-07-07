# ADR-0005: Shopify Studio Services Page (own-services price exception)

> **Scope**: New `/shopify-studio` page marketing the owner's Shopify store-building services,
> cross-linking, and chatbot grounding.

- **Status:** Accepted
- **Date:** 2026-06-18
- **Feature:** 003-shopify-studio
- **Context:** The owner runs a separate Shopify development service business ("Ibrahim Digital
  Solutions", Official Shopify Partner) whose landing page lived only on a **protected Vercel
  preview URL** (returns 401 publicly). It had no presence on the main affiliate site, so existing
  traffic and the 24/7 AI assistant weren't converting into service leads. The owner wanted the
  offering brought into this project as a polished page, linked everywhere, and known to the chatbot
  — shipped together with the already-pending commits through the gated CI/CD pipeline.

## Decision

1. **Native recreate, not link-out.** Rebuild the services landing as in-project pages
   (`src/app/shopify-studio/{page.tsx,ShopifyStudioClient.tsx}`) with content in a single typed
   module `src/lib/studio.ts` (content-as-config, mirroring `digital.ts`). No dependency on the
   protected preview URL; contact CTAs go to WhatsApp / Email / LinkedIn / Upwork.
2. **Service prices ARE shown.** These are the owner's OWN services (not affiliate products), so —
   exactly like the Gumroad `/digital-store` — they are the documented exception to Constitution
   Principle I (no-price applies to **AliExpress** products only). Documented in the `studio.ts`
   header and the spec's Constitution Check.
3. **Non-affiliate external links.** Contact/CTA links use `target="_blank" rel="noopener
   noreferrer"` — NOT `sponsored nofollow` (Principle III is about affiliate links).
4. **Structured data via the single chokepoint.** Add `professionalServiceLd()` to `src/lib/seo.ts`
   (`@type: ProfessionalService` with an `AggregateOffer` lowPrice range) + `breadcrumbLd`.
5. **Cross-link everywhere + chatbot.** Navbar (More + mobile), Footer nav, `sitemap.ts`, home-page
   banner, and a ChatWidget quick-link. The chat `SYSTEM_PROMPT` gains a "Shopify Studio Services"
   block + a routing rule for store-build/Shopify/dropshipping/migration intents. A
   `ibrahim:open-chat` window event lets the page's "Chat with AI Assistant" button open the widget.

## Consequences

### Positive
- A new, high-intent lead surface; the AI assistant can route store-build enquiries.
- No external dependency, no new packages, no DB; reuses existing patterns (`accessibleText`,
  hover/glow cards, SSG page pattern, JSON-LD chokepoint).
- Honest by construction: portfolio explicitly labelled demo builds; no fabricated client reviews.

### Negative
- A **second** price-bearing surface to keep accurate (alongside Gumroad). Mitigated by centralising
  values in `studio.ts` and the ADR/spec notes.
- Portfolio uses Unsplash stock + gradient mockups until real client screenshots are added.
- LinkedIn/Upwork profile URLs are best-guess placeholders to confirm/replace by the owner.

## Alternatives Considered
- **Link out to the preview portfolio**: rejected — the URL is a protected preview (401), not a
  stable public domain.
- **Hide prices, quote-only**: rejected — owner chose to show real listed service prices (allowed
  for own services), matching the source landing and improving conversion clarity.
- **Embed a lead-capture form**: out of scope; reuse existing contact channels for now.

## References
- Spec/Plan/Tasks: `specs/003-shopify-studio/`
- Files: `src/lib/studio.ts`, `src/app/shopify-studio/*`, `src/lib/seo.ts`, `src/components/{Navbar,Footer,ChatWidget}.tsx`, `src/app/{page,sitemap}.tsx`, `src/app/api/chat/route.ts`, `e2e/smoke.spec.ts`
- Related ADRs: ADR-0001 (raw `<img>`), ADR-0003 (gated single-deployer pipeline)
- Constitution: I (own-services price exception), II (honest portfolio), III (non-affiliate rel)
