# CLAUDE.md — Project Memory & Context

> Read this file first. It is the single source of truth for how this project is built,
> wired, and deployed. It exists so any AI agent (or developer) can work on this repo
> without re-analysing the live site from scratch. Keep it updated when things change.

---

## 1. What this project is

**IBRAHIM'S SHOP** — an AliExpress **affiliate** website. It curates and reviews
products and links out to AliExpress (we earn affiliate commission). It does **not**
sell or ship anything itself; all checkout happens on AliExpress.

- **Live URL:** https://aliexpress-toppicks.vercel.app
> **CATALOG (Feature 005, 2026-07-08):** 24 active products in `src/lib/data.ts` (`products`)
> + 3 archived seasonal items (`archivedProducts`, restore next season). 6 new trending products
> added (id 22-27) with real images + AliExpress affiliate links. Promo codes removed. See
> `specs/005-catalog-refresh-trending-products/`.

> **⚡ MIGRATION (2026-07): Cloudflare Pages (static export).** This repo is being
> migrated off Vercel onto Cloudflare Pages via `output: 'export'` (see ADR-0006 &
> `specs/004-cloudflare-migration`). Build: `npm run build` → static `out/`. The two API
> routes (`/api/chat`, `/api/subscribe`) are DEFERRED (moved to `deferred/api/`) and the
> chatbot + subscribe UI degrade gracefully behind flags in `src/lib/features.ts`.

- **Repo:** `hafiznaveedchuhan-ctrl/aliexpress-toppicks` (private)
- **Owner / contact:** Hafiz Naveed Uddin — `hafiznaveedchuhan@gmail.com`
- **Audience / markets:** USA, UK, Canada, Germany, Brazil, Korea + worldwide.

### Sister site (decoy)
There is a near-identical mirror repo `hafiznaveedchuhan-ctrl/fatima-zehra-toppicks`
(live: fatima-zehra-toppicks.vercel.app). It is intentionally kept as a **backup/decoy
and is NOT promoted anywhere**. Do **not** assume changes must be mirrored there unless
the owner explicitly asks. (Most code is byte-identical to this repo.)

---

## 2. Tech stack

- **Next.js 14.2.3** — App Router (`src/app`)
- **React 18**, **TypeScript 5**
- **Tailwind CSS 3.4** (utility classes; many inline `style={{}}` hex colors too)
- **lucide-react** icons
- **Node 24** on Vercel (no `.nvmrc`; local dev any Node 18+)
- No database. No localStorage. State is in-memory / React state only.

Scripts: `npm run dev`, `npm run build`, `npm run start`, `npm run lint`.

---

## 3. Project structure

```
src/
  app/
    page.tsx                      Home (hero, 24 product cards, trust section, newsletter, CTA)
    products/page.tsx             All products grid
    products/[productId]/         Dynamic product detail (page.tsx + ProductDetail.tsx)
    blog/page.tsx                 Blog index (cards → /blog/[slug])
    blog/[slug]/page.tsx          Dynamic per-article page (built from product data)
    lookbook/page.tsx
    reviews/page.tsx              HONEST reviews page (points to AliExpress; no fake quotes)
    about/page.tsx
    contact/page.tsx              Contact info + <ContactForm/> (Web3Forms)
    promotions/page.tsx           Promo products (no prices)
    shop-now/page.tsx             Quick affiliate link list
    digital-store/page.tsx        Gumroad digital products (these DO show prices)
    shopify-studio/               Owner's Shopify store-building SERVICES page (page.tsx + ShopifyStudioClient.tsx; prices shown — own services, like digital-store)
    privacy/ terms/ affiliate-disclosure/   Legal pages
    api/chat/route.ts             Chat assistant backend (keyword product matcher)
    api/subscribe/route.ts        Newsletter capture → Formspree
    layout.tsx, globals.css, sitemap.ts, robots.ts
  components/
    Navbar.tsx                    Brand + 3D animated SVG logo (IbrahimLogo)
    Footer.tsx                    Links, legal links, newsletter, disclosure
    ProductCard.tsx
    ContactForm.tsx               'use client' — Web3Forms contact form
    NewsletterSignup.tsx          'use client' — posts to /api/subscribe
    ChatWidget.tsx                Floating chat widget
  lib/
    data.ts                       SINGLE SOURCE for the 19 products + SOCIAL_LINKS (+ legacy testimonials, now unused)
    blog.ts                       19 blog posts (slug ↔ product mapping)
    digital.ts                    Gumroad digital products (prices shown — own goods)
    studio.ts                     Shopify Studio services content (services/portfolio/pricing/process — own services, prices shown)
    seo.ts                        JSON-LD builders incl. productLd (no price), professionalServiceLd (Shopify Studio)
public/
  images/                         Product images (see §6)
  robots.txt, sitemap.xml, google*.html
```

---

## 4. Data model — `src/lib/data.ts`

`products` is an array of **19** objects. Each product:

| field | notes |
|---|---|
| `id` | number |
| `name`, `shortName`, `tagline` | display copy |
| `price`, `priceNote` | **price is NOT rendered** anywhere (see §7). `priceNote` (e.g. "Free shipping") IS shown |
| `badge`, `badgeColor`, `emoji`, `category` | UI |
| `rating` | shown as "{rating} on AliExpress" (indicative) |
| `reviews` | **kept in data but NOT rendered** (was fabricated; removed from UI) |
| `soldCount` | now the literal string "Popular on AliExpress" |
| `affiliateLink` | AliExpress `s.click.aliexpress.com/...` link |
| `productId` | URL slug → `/products/{productId}` and matches `blog.ts` `pid` |
| `features[]`, `benefits[]`, `targetAudience`, `description` | long-form copy |
| `images[]` | array of `/images/*` paths; **images[0] is the display image** |
| `fallback` | shown if images fail to load |
| `accent`, `accentLight` | per-product theme color (hex) |

`SOCIAL_LINKS` (same file): tiktok, pinterest, **youtube** (@HAFIZNAVEEDCHUHAN), reddit, email, whatsapp, blog. YouTube is shown alongside TikTok/Pinterest in the navbar, footer, and contact page.

`blog.ts` → `blogPosts[]`: `{ slug, pid, t, cat, min, emoji, tag, desc }`. `pid` must equal a
product's `productId`. The blog article page pulls that product's real data to build the article.

---

## 5. Integrations & external services

| Feature | How | Where | Limit |
|---|---|---|---|
| **Newsletter signup** | `/api/subscribe` forwards JSON to **Formspree** `https://formspree.io/f/xdavowvz` → owner Gmail | `NewsletterSignup.tsx` (home + footer) | Formspree free: 50 submissions/month |
| **Contact form** | **Client-side** POST to **Web3Forms** `https://api.web3forms.com/submit` (access key `8a078339-b94a-4774-84b3-dceb6484ec03`, public) → owner Gmail | `ContactForm.tsx` on `/contact` | Web3Forms free: 250 submissions/month |
| **Analytics** | Google Analytics 4, id `G-984X818MPJ` | `layout.tsx` | — |
| **Affiliate** | AliExpress affiliate links per product | `data.ts` | — |
| **Digital products** | Gumroad links (`naveedster65.gumroad.com/l/...`) | `Footer.tsx`, `/digital-store` | — |
| **AI Chat agent ("Ibrahim")** | Anthropic Claude (`ANTHROPIC_API_KEY` env var on Vercel), model `claude-3-5-haiku-20241022`, streaming SSE via POST `/api/chat` with conversation history; grounded on the product catalog; honesty rules enforced; multilingual incl. Roman Urdu | `api/chat/route.ts` + `ChatWidget.tsx` | pay-per-token (Haiku = cheap) |

**Chat API hardening:** `/api/chat` now enforces an Origin/Referer allowlist (`ALLOWED_HOSTS`), a per-IP in-memory sliding-window rate limit (15/min), and a 1000-char message cap — to prevent abuse/cost-drain of the Anthropic key. (In-memory limiter is best-effort across serverless instances; Upstash Redis is the cross-instance upgrade if needed.)

**IMPORTANT — Web3Forms is client-side only on free plan.** Submitting from a server
(API route / curl) returns *"This method is not allowed... use client side"*. That is
expected. The contact form works because it posts from the user's browser. Do NOT move
the contact submission into a server route.

`SUBSCRIBE_WEBHOOK` (optional Vercel env var) overrides the Formspree default in
`api/subscribe/route.ts` if the owner ever switches providers.

---

## 6. Images

- All product images live in `public/images/` and are referenced as `/images/NAME`.
- The owner uploads replacement product photos; we copy them into `public/images/`
  with a clean uppercase name and set the product's `images[]` to that single file
  (and update `fallback` to match) so the display is always correct.
- Replaced photos use a `-NEW` / `-NEW2` suffix to bust the CDN cache when re-uploaded.
- All product images are compressed/resized (max ~1200px, JPEG q82) and lazy-loaded (`loading="lazy" decoding="async"` on every `<img>`; detail hero stays eager). Opaque PNGs were converted to JPEG. `next.config` keeps `images.unoptimized:true` (raw `<img>` used, not `next/image`) — a future upgrade is to migrate to `next/image`.

---

## 7. Content & compliance rules (DO NOT BREAK)

These were deliberate fixes. Keep them.

1. **No prices for AliExpress products.** Never render `product.price`. Use the CTA
   "See price on AliExpress →" / "Check Price & Buy on AliExpress". (Gumroad digital
   products on `/digital-store` are the **only** place prices are shown — that's correct.)
2. **No fabricated social proof.** Do NOT add fake named testimonials, fake exact review
   counts, or "I tested it for 30 days" first-person claims. Ratings are shown as
   "{rating} on AliExpress" with an *indicative — verify on AliExpress* disclaimer. The
   `/reviews` page must keep pointing users to real AliExpress reviews, not invent quotes.
3. **Honest affiliate disclosure.** FTC/ASA compliant. Footer line + `/affiliate-disclosure`
   page must stay accurate ("commission at no extra cost to you", ratings indicative).
4. **Child-safe, honest marketing.** No misleading medical/results guarantees.

---

## 8. Branding

- Name: **IBRAHIM'S SHOP** (use the curly apostrophe `'` — `IBRAHIM'S` — to avoid JS/JSX
  quote-escaping issues). Previous name was "AffiliAI TopPicks" (fully removed).
- Logo: **SVG "IS" Badge** (`IbrahimLogo` in `Navbar.tsx`) — a 40px rounded-square with the
  brand gradient (purple→rose→gold) and an "IS" monogram, subtle hover scale. Fixed at 40px so
  navbar height/spacing never shifts. The favicon (`src/app/icon.svg`) + regenerated
  `og-image.png`/`apple-touch-icon.png` (via `scripts/gen-brand-assets.mjs`) share this mark.
  (The old CSS 3D-coin — `ib-coin`/`ibSpinY`/`ib-face`/`ib-sheen` — was removed.) See ADR-0004.
- Palette: purple `#7c3aed` → rose `#f43f5e` → gold `#f59e0b`. Contact section uses
  emerald `#10b981`.
- Do NOT write the count "19" in copy (owner removed it: "Premium Products", not "19 Premium Products").

---

## 9. Deployment — Vercel

- **Auto-deploys** on every push to `main` (GitHub → Vercel integration).
- Team: `hafiznaveedchuhans-projects`. Project: `aliexpress-toppicks`. Plan: **Hobby (free)**.

### ⚠️ CRITICAL deployment gotcha (commit email)
Vercel **BLOCKS** deployments whose git **commit author email does not match a GitHub
account**. A `...@users.noreply.github.com` email causes:
*"Deployment Blocked — the commit email could not be matched to a GitHub account."*
The deployment shows state `BLOCKED` with **empty build logs** (it never builds — this is
NOT a code error).

**Always commit as:**
```
git config user.email "hafiznaveedchuhan@gmail.com"
git config user.name  "hafiznaveedchuhan-ctrl"
```
If a blocked commit was already pushed, fix the author and force-push:
```
git rebase HEAD~N --exec "git commit --amend --reset-author --no-edit"
git push --force origin main
```

### Other Vercel watch-items
- Hobby plan limits daily deployments and (technically) disallows commercial use — too
  many deploys in a short window, or a commercial-use flag, can also block/queue deploys.
- After pushing, verify: deployment READY **and** the live site reflects the change
  (curl the live URL). Don't declare done on push alone.

---

## 10. Working conventions

- Server components by default; add `'use client'` only for interactive components
  (ContactForm, NewsletterSignup, Navbar, ChatWidget).
- Styling: Tailwind utilities + inline `style={{}}` hex for per-product accents.
- Icons: `lucide-react`.
- Always run `npm run build` locally before committing — it must pass.
- The owner prefers short, point-to-point replies (Roman Urdu + English). They value
  honest review/critique over flattery, and they want the live result verified after each task.
- **Spec-driven (see §13):** non-trivial features/enhancements MUST go through the spec-kit
  flow (constitution → spec → plan → tasks → ADR → PHR → implement) and be **browser-verified
  with Playwright** before being declared done. No ad-hoc source edits for enhancement work.

---

## 11. Routes (full list)

Public pages: `/`, `/products`, `/products/[productId]`, `/blog`, `/blog/[slug]`,
`/lookbook`, `/reviews`, `/about`, `/contact`, `/promotions`, `/shop-now`,
`/digital-store`, `/shopify-studio`, `/privacy`, `/terms`, `/affiliate-disclosure`.
APIs: `/api/chat`, `/api/subscribe`.
Blog pages (`/blog/[slug]`) are statically generated (`generateStaticParams`). **Product pages
(`/products/[productId]`) currently render dynamically (`ƒ`) — they have NO `generateStaticParams`**
(add one over `products[].productId` to pre-render; see `docs/reverse-engineered/spec.md` Gap G7).

---

## 12. Current state / open items (update me!)

- ✅ Rebranded to IBRAHIM'S SHOP + animated logo.
- ✅ Prices removed from all 19 products (Gumroad prices kept).
- ✅ Per-article blog pages live.
- ✅ Fabricated social proof removed; honest reviews page; honest disclosures.
- ✅ Email capture (Formspree) + Contact form (Web3Forms), both → owner Gmail, both tested.
- ✅ Legal pages (Privacy / Terms / Affiliate Disclosure) + footer links.
- ✅ Product display images replaced for: LED mask, Father's Day, neck massager,
  ice roller/gua sha, aroma diffuser, tumbler, gold jewelry.
- [x] DONE: hi-res replacements for the 4 previously low-res photos.
- [x] DONE: AI shopping agent "Ibrahim" live (Claude Haiku 4.5, falls back to a known-good model) — 24/7 product + general queries, multilingual incl. Roman Urdu (always Latin script), affiliate links, honesty rules. Validated across 10 scenarios (relevance, price/reviews rules, medical honesty, order/refund, disclosure, lead capture, off-topic, memory).
- [x] DONE: Chat widget restyled to premium brand-gradient UI (Ibrahim avatar, glow header, animated launcher, gradient bubbles/buttons).
- [x] DONE: YouTube channel integrated alongside TikTok/Pinterest (navbar, footer, contact).
- [x] DONE: Blog audit — all 19 products already have a blog post (0 missing).
- [x] DONE (feature **002**, 2026-06-08): **Logo → SVG "IS" Badge** + favicon (`icon.svg`) + og/apple assets.
- [x] DONE (002): **Gated CI/CD** — `.github/workflows/ci.yml` (lint+typecheck+build+Playwright e2e → Vercel deploy); added missing `.eslintrc.json`; `e2e/smoke.spec.ts` + `playwright.config.ts`. See ADR-0003.
- [x] DONE (002): **UI accessibility** — live home Lighthouse **Accessibility / Best-Practices / SEO = 100** (desktop); `lib/colors.ts` `accessibleText()`; fixed a global `.text-slate-*{!important}` hack that made the dark footer's text dark-on-dark; mobile-menu ARIA; tap-targets. See ADR-0004.
- [x] DONE (002): removed two live Constitution-II violations — "Join 50,000+ happy customers" + the "19" stat count.
- ✅ **DONE (002): pipeline is now the sole deployer.** 002 pushed to `main` (`574ed61`/`75df062`); cross-page a11y/SEO fixes pushed (`952f25f`). The 3 GitHub Actions secrets (`VERCEL_TOKEN`, `VERCEL_ORG_ID=team_ObHCLkRMAM0aQlNWRRZj2ClI`, `VERCEL_PROJECT_ID=prj_bwC9rfob2WcsX4L2nzqle0W7akMt`) are set, and Vercel git auto-deploy is **disabled** via project **Ignored Build Step = `exit 0`** (Vercel API). So GitHub Actions `deploy` job (gated on `quality`+`e2e`) is the only path to production; Vercel's own git builds now skip. Spec: `specs/002-cicd-ui-logo/`. **Security TODO (owner):** the Vercel token currently in the secret was exposed in chat — rotate it (Vercel → Settings → Tokens → create fresh → I swap the secret → revoke old) and revoke the leaked GitHub PAT.
- [x] DONE (feature **003**, 2026-06-18): **Shopify Studio** services page (`/shopify-studio`) — recreated the owner's "Ibrahim Digital Solutions" Shopify store-building landing natively (6 services, 4 demo portfolio, 3 pricing tiers, 5-step process, why-me, contact). Stylish hover/glow UI, Unsplash imagery, AA via `accessibleText`. Content in `src/lib/studio.ts`; `ProfessionalService` JSON-LD via `seo.ts` `professionalServiceLd()`. Cross-linked in Navbar (More + mobile), Footer, sitemap, ChatWidget quick-link; chatbot `SYSTEM_PROMPT` teaches it to recommend store-build services. A reusable `src/components/StudioPromo.tsx` banner (heading + internal CTA + external live-site link) is placed on **home, contact, blog, about**. The owner's original standalone Shopify site is linked via `STUDIO.liveSite` in `src/lib/studio.ts` — 3 external CTAs on `/shopify-studio` (hero, portfolio, contact) + the StudioPromo link on the 4 pages. **Prices shown = own services** (2nd documented exception alongside Gumroad; Constitution I = AliExpress only). External CTAs (WhatsApp/Email/LinkedIn/Upwork + live site) use `rel="noopener noreferrer"` (non-affiliate). Verified: build static `○`, 16/16 Playwright e2e pass, 0 console errors desktop+mobile. ADR-0005; spec `specs/003-shopify-studio/`. **Owner TODO:** (1) the `STUDIO.liveSite` deployment currently has **Vercel deployment protection** (public visitors hit a login wall) — disable protection or set a public production URL; (2) confirm/replace LinkedIn & Upwork profile URLs in `src/lib/studio.ts`; (3) swap demo Unsplash images for real store screenshots.
- ℹ️ Mobile/desktop **Performance** capped by ADR-0001 (raw `<img>`, no `next/image`) + GA4; live desktop perf ≈ 84 (a11y/bp/seo = 100). 100 perf would need revisiting ADR-0001.
- ℹ️ Traffic strategy is off-site (Pinterest, TikTok, YouTube, Blogger). Facebook/Meta is off-limits (owner account banned).

---

## 13. Governance — Spec-Kit workflow (`.specify/`)

All non-trivial work follows a **spec-driven, constitution-governed** process. The scaffold
lives in `.specify/` and is driven by the `sp.*` slash commands (`.claude/commands/sp.*.md`).

**Artifact map:**
| Stage | Command | Output |
|---|---|---|
| Governance | `sp.constitution` | `.specify/memory/constitution.md` — non-negotiable project principles |
| Specify | `sp.specify` | per-feature `spec.md` (user stories + measurable acceptance criteria) |
| Plan | (plan step) | `plan.md` — technical approach + constitution-compliance check |
| Tasks | `sp.tasks` | `tasks.md` — atomic, ordered, each with file path + verify step |
| Analyze | `sp.analyze` | spec ↔ plan ↔ tasks consistency report |
| Decisions | `sp.adr` | Architecture Decision Records (template: `.specify/templates/adr-template.md`) |
| History | `sp.phr` | Prompt History Records — one per implementation prompt/decision |
| Implement | `sp.implement` | the actual code changes, constitution-compliant |

**Rules:**
1. **Constitution is supreme** — it codifies CLAUDE.md §7 content/compliance rules (no prices,
   no fabricated social proof, FTC disclosure + `rel="sponsored nofollow"`, child-safe). Any
   change that conflicts with it is rejected.
2. **Spec before code** — features/enhancements need a `spec.md` + `tasks.md` first.
3. **Browser-verified** — UI/SEO changes are confirmed with Playwright (`browsing-with-playwright`
   skill) in the owner's browser: navigate edited page, screenshot, inspect `rel`/JSON-LD/GA4.
4. **PHR per change** — record the prompt/decision trail so work is traceable.
5. Build gate + Vercel commit-email gate (§9) + verify-live still apply.

**Feature 001 (June 2026):** 360° audit backlog (affiliate `rel` compliance, page metadata,
Product/Organization/Breadcrumb schema, GA4 events, security headers, image re-compression,
type-safety, dead-code cleanup). Decision locked: **keep raw `<img>` + re-compress (no
`next/image`)** — ADR-0001. See `specs/001-site-enhancement-360/`.

**Feature 002 (2026-06-08):** Gated CI/CD + UI accessibility 100 + logo/favicon. Outputs:
`specs/002-cicd-ui-logo/{spec,plan,tasks}.md`, **ADR-0003** (gated pipeline + break-glass
direct-deploy model), **ADR-0004** (logo/favicon + `accessibleText` AA colour + footer-scoped
fix for the global slate `!important` hack). Live a11y/BP/SEO = 100. **Open:** push 002 to
GitHub to reconcile live↔repo + activate CI (see §12).

**CI/CD note:** `next lint` requires `.eslintrc.json` (else it hangs interactively in CI). The
gate is `lint → typecheck (tsc --noEmit) → build → playwright test`; Actions is the single
deployer (disable Vercel git auto-deploy). Break-glass manual deploy: `vercel deploy --prod`
from a **space-free copy** (the in-repo path has spaces/parens → local `next build` fails;
Vercel/CI build clean). Always reconcile a manual deploy with a git push.

---

_Last reviewed: June 2026. When you change behaviour, integrations, branding, or
deployment, update the relevant section above so this file stays the project's memory._
