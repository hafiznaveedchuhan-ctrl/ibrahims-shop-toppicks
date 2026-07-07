# Feature Specification: 360° SEO, Affiliate-Compliance, Conversion, Analytics & Security Enhancement

**Feature Branch**: `001-site-enhancement-360`  
**Created**: 2026-06-08  
**Status**: Draft  
**Input**: Full-audit-driven enhancement of IBRAHIM'S SHOP (Next.js 14 AliExpress affiliate site) covering affiliate compliance, SEO, analytics, performance, security, conversion, and code quality.

## User Scenarios & Testing *(mandatory)*

The "users" of this feature are: the **shopper** (site visitor), the **site owner** (revenue/ranking), and **search engines / crawlers**. Each story below is an independently shippable slice.

### User Story 1 - Affiliate links are compliant & trustworthy (Priority: P1)

Every outbound AliExpress link on the site signals to search engines and regulators that it is a
paid/affiliate link, protecting the site's rankings and the owner's affiliate account.

**Why this priority**: Non-compliant affiliate links risk Google penalties and FTC/ASA violations,
and directly threaten the revenue channel. Highest-risk, lowest-effort fix.

**Independent Test**: Open every page with affiliate CTAs, inspect each AliExpress `<a>` in the
browser — all carry `rel="sponsored nofollow noopener noreferrer"` and `target="_blank"`.

**Acceptance Scenarios**:

1. **Given** a product card on the home/products page, **When** I inspect the "Buy on AliExpress"
   link, **Then** its `rel` is `sponsored nofollow noopener noreferrer`.
2. **Given** the footer product list, **When** I inspect any product link, **Then** its `rel` is
   `sponsored nofollow noopener noreferrer`.
3. **Given** the chat assistant returns a product, **When** I inspect its "Buy on AliExpress"
   button, **Then** its `rel` is `sponsored nofollow noopener noreferrer`.
4. **Given** any own-product (Gumroad) link, **When** inspected, **Then** it does NOT carry
   `sponsored`/`nofollow` (only `noopener noreferrer`).

---

### User Story 2 - Search engines fully understand every page (Priority: P1)

Every public page presents a unique, accurate title/description and rich structured data so it can
rank well and earn rich results (star ratings, breadcrumbs, organization knowledge).

**Why this priority**: Missing metadata and incomplete schema directly suppress organic CTR and
rich-result eligibility — the site's primary (off-site) traffic strategy depends on this.

**Independent Test**: Crawl each route; confirm a unique `<title>` + meta description + canonical;
validate Product/Organization/Breadcrumb JSON-LD in Google Rich Results Test.

**Acceptance Scenarios**:

1. **Given** any public page (incl. `/products`, `/about`, `/contact`, `/promotions`, `/shop-now`,
   `/digital-store`), **When** I view source, **Then** it has a unique title, meta description, and
   canonical URL.
2. **Given** a product detail page, **When** validated, **Then** it emits Product JSON-LD with
   `aggregateRating` (rating + reviewCount) and `brand`, plus a BreadcrumbList, and contains **no
   price value** anywhere.
3. **Given** any page, **When** validated, **Then** the site emits Organization JSON-LD (name, url,
   logo, social `sameAs`).
4. **Given** a crawler requests the sitemap, **When** it fetches `/sitemap.xml`, **Then** exactly
   one sitemap is served (dynamic), and no conflicting static file exists.
5. **Given** a social/PWA crawler, **When** it reads the head, **Then** `manifest.json`,
   `og-image.png`, and `apple-touch-icon.png` are present and referenced.

---

### User Story 3 - Owner can measure what drives revenue (Priority: P2)

The owner sees, in analytics, which products get clicked, which digital products convert, and how
many people subscribe or open the chat — so spend and effort can follow the data.

**Why this priority**: Without conversion events the owner is flying blind on ROI; needed for every
later optimization, but not a compliance/ranking risk, so P2.

**Independent Test**: In analytics debug view, perform each action and confirm the matching event
fires with expected parameters.

**Acceptance Scenarios**:

1. **Given** I click any affiliate CTA, **When** the click fires, **Then** an `affiliate_click`
   event records the product label.
2. **Given** I click a digital-product buy link, **When** it fires, **Then** a
   `digital_purchase_click` event records the product.
3. **Given** I submit the newsletter form, **When** it succeeds, **Then** a `newsletter_signup`
   event fires.
4. **Given** I open the chat widget, **When** it opens, **Then** a `chat_open` event fires.

---

### User Story 4 - Pages load fast on mobile (Priority: P2)

Images are lightweight so pages — especially product pages on mobile — load quickly, improving
Core Web Vitals and reducing bounce.

**Why this priority**: Speed affects both ranking and conversion, but is lower-risk than compliance;
constrained to re-compression only (no `next/image` migration).

**Independent Test**: Measure total image payload before/after; load product pages and confirm no
broken/blurred images and visibly faster largest-image paint.

**Acceptance Scenarios**:

1. **Given** the `public/images` set (~13MB today), **When** re-compressed, **Then** total payload
   drops materially (target ≥50% reduction) with images ≤1200px at ~q80.
2. **Given** any page using product images, **When** loaded, **Then** every `<img>` still renders
   (no broken/fallback), keeps `loading="lazy" decoding="async"`, and uses cache-busted sources.

---

### User Story 5 - Site is safer & forms aren't abused (Priority: P2)

Security headers protect visitors, secrets can't leak via git, and the newsletter endpoint resists
bot flooding.

**Why this priority**: Reduces real risk (clickjacking, key leak, spam) at low effort; not blocking
revenue but protects it.

**Acceptance Scenarios**:

1. **Given** any response, **When** headers are inspected, **Then** `X-Frame-Options`,
   `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` are present.
2. **Given** the repository, **When** ignore rules are checked, **Then** `.env` is git-ignored.
3. **Given** rapid repeated newsletter submissions from one client, **When** the limit is exceeded,
   **Then** further requests are rejected and failures are logged (not silently swallowed).

---

### User Story 6 - Higher-margin digital products are discoverable (Priority: P3)

A shopper on the home page sees the four digital products (the owner's own, higher-margin items)
and can reach checkout in one click.

**Why this priority**: Pure upside (own-margin revenue), but additive rather than fixing a defect.

**Acceptance Scenarios**:

1. **Given** the home page, **When** I scroll above the newsletter, **Then** a compact 4-card
   "Digital Systems" section links each Gumroad product (prices allowed here — Gumroad exception).
2. **Given** I click a digital card, **When** it fires, **Then** a `digital_purchase_click` event
   records the product and opens the Gumroad link.

---

### User Story 7 - Codebase is maintainable (Priority: P3)

Contributors work against typed data structures and no dead code, reducing future bugs.

**Acceptance Scenarios**:

1. **Given** the code, **When** type-checked, **Then** the key `any` offenders are replaced with
   `Product`, `DigitalProduct`, `Deal`, `BlogPost` interfaces and `npm run build` passes.
2. **Given** `data.ts`, **When** reviewed, **Then** the unused `testimonials` export is removed and
   nothing references it.

---

### Edge Cases

- A re-compressed image fails to load → the existing `fallback` image MUST still display.
- A page's canonical must point to its own absolute URL, not the home page.
- Product schema MUST omit `price` even though `offers` is present (Constitution Principle I) — only
  `url` + `availability` allowed in `offers`.
- Newsletter rate-limit is best-effort in-memory across serverless instances; it MUST NOT throw a
  500 to a legitimate user when an instance restarts.
- GA4 events MUST no-op safely if `gtag` is unavailable (ad-blockers) — never break the click.

## Requirements *(mandatory)*

### Functional Requirements

**Affiliate compliance**
- **FR-001**: System MUST render every outbound AliExpress affiliate link with
  `rel="sponsored nofollow noopener noreferrer"` and `target="_blank"` (ProductCard, Footer,
  ChatWidget brought in line with ProductDetail/blog).
- **FR-002**: System MUST NOT add `sponsored`/`nofollow` to own-product (Gumroad) links.

**SEO**
- **FR-003**: Every public page MUST export a unique title, meta description, and canonical URL.
- **FR-004**: Product detail pages MUST emit Product JSON-LD including `aggregateRating`
  (ratingValue + reviewCount) and `brand`, plus a BreadcrumbList.
- **FR-005**: System MUST NOT include any price value in Product JSON-LD; `offers` MAY contain only
  `url` and `availability`.
- **FR-006**: Root layout MUST emit Organization JSON-LD (name, url, logo, social `sameAs`) and
  include `viewport` and `theme-color`.
- **FR-007**: System MUST serve exactly one sitemap (the dynamic route); the conflicting static
  `public/sitemap.xml` MUST be removed.
- **FR-008**: System MUST provide `manifest.json`, `og-image.png` (1200×630), and
  `apple-touch-icon.png`, referenced from page metadata.

**Analytics**
- **FR-009**: System MUST fire `affiliate_click` (with product label) on affiliate CTA clicks.
- **FR-010**: System MUST fire `digital_purchase_click` (with product) on digital-product clicks.
- **FR-011**: System MUST fire `newsletter_signup` on successful subscription.
- **FR-012**: System MUST fire `chat_open` when the chat widget opens.
- **FR-013**: Analytics calls MUST fail safe (no error if tracking is blocked/unavailable).

**Performance**
- **FR-014**: System MUST re-compress `public/images` to ≤1200px, ~q80 WebP/AVIF while keeping raw
  `<img>` tags (no `next/image`), preserving `loading="lazy" decoding="async"` and a working
  fallback; updated sources MUST be cache-busted.

**Security**
- **FR-015**: System MUST send `X-Frame-Options`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy`, and `Permissions-Policy` headers on responses.
- **FR-016**: `.env` MUST be git-ignored.
- **FR-017**: The newsletter endpoint MUST apply a per-client rate limit (reusing the chat route's
  in-memory sliding-window pattern) and MUST log failures instead of silently swallowing them.

**Conversion**
- **FR-018**: The home page MUST present a compact 4-card "Digital Systems" section above the
  newsletter, linking the four Gumroad products (prices allowed), with click tracking.

**Code quality**
- **FR-019**: Key `any` types MUST be replaced with `Product`, `DigitalProduct`, `Deal`, `BlogPost`
  interfaces; `npm run build` MUST pass.
- **FR-020**: The unused `testimonials` export in `data.ts` MUST be removed.

**Out of scope (locked):** `next/image` migration; Upstash/Redis rate-limiting; Sentry/APM;
CSP enforcement (Report-Only only, optional); brand-consistency (WhatsApp/Reddit) is optional/low.

### Key Entities

- **Product**: a curated AliExpress item (id, name, shortName, category, rating, reviews, emoji,
  accent colors, images, fallback, affiliateLink, productId). Price exists in data but is never
  rendered.
- **DigitalProduct**: an owned Gumroad item (name, price [shown], original price, sold count,
  rating, gumroad link, copy). Prices ARE shown for these.
- **Deal**: a promotional product entry used on `/promotions` (no price shown).
- **BlogPost**: a blog entry (slug, optional `pid` → productId, title, category, body/faq).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of AliExpress affiliate links across the site carry
  `rel="sponsored nofollow noopener noreferrer"` (0 non-compliant links found on inspection).
- **SC-002**: 100% of public routes return a unique title + meta description + canonical (0 pages
  missing metadata).
- **SC-003**: Product, Organization, and BreadcrumbList structured data pass Google Rich Results
  Test with 0 errors, and 0 price values appear in Product structured data.
- **SC-004**: All four conversion events (`affiliate_click`, `digital_purchase_click`,
  `newsletter_signup`, `chat_open`) are observable in analytics debug view during a single manual
  test pass.
- **SC-005**: Total product-image payload is reduced by ≥50% versus the ~13MB baseline, with 0
  broken images observed across product pages.
- **SC-006**: Security headers (4 listed) are present on 100% of sampled responses, and `.env` is
  confirmed git-ignored.
- **SC-007**: The home page surfaces all 4 digital products above the newsletter, each reaching
  Gumroad in one click.
- **SC-008**: `npm run build` passes with the key `any` offenders typed and the dead `testimonials`
  export removed.
- **SC-009**: Every user-facing change in this feature is confirmed via Playwright browser
  verification (screenshot + DOM/JSON-LD/event inspection) before being marked done.
