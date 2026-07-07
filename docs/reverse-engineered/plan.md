# IBRAHIM'S SHOP — Reverse-Engineered Implementation Plan

**Version**: 1.0 (Reverse Engineered)
**Date**: 2026-06-09
**Source**: `/aliexpress-toppicks-main`

---

## Architecture Overview

**Style**: **Static-first, content-driven JAMstack** on Next.js App Router — a presentational
front end backed by **typed in-repo data modules** (no database) plus **two thin serverless API
routes** for the only dynamic concerns (AI chat streaming, lead forwarding).

**Reasoning** (inferred): the product is a *read-mostly affiliate funnel*. Purchasing, payments and
inventory live on AliExpress, so there is no transactional backend to build. The dominant forces are
**SEO/GEO, page speed, accessibility, and compliance** — all best served by static generation +
JSON-LD + a tiny dynamic surface. A DB would add cost and risk with no functional payoff.

```
                         ┌─────────────────────────────────────────────┐
   Social traffic  ─────▶│  Next.js App Router (Vercel, static + RSC)   │
 (Pinterest/TikTok/      │                                              │
  YouTube/Blogger)       │  Pages (server components by default)        │
                         │   /  /products[/id]  /blog[/slug]  /contact  │
                         │   /promotions /shop-now /digital-store ...   │
                         │                                              │
                         │  Client islands ('use client'):              │
                         │   Navbar  ChatWidget  ContactForm            │
                         │   NewsletterSignup  *Client.tsx grids        │
                         └───────┬───────────────────────┬──────────────┘
                                 │                        │
                  typed data     │                        │  SSE / JSON
              ┌──────────────────▼─────┐        ┌─────────▼───────────────┐
              │ src/lib/*.ts (no DB)   │        │ /api/chat   (Anthropic) │
              │ data · blog · digital  │        │ /api/subscribe (Formspree)
              │ seo · colors · analytics│       └─────────────────────────┘
              └────────────────────────┘                 │
                                          AliExpress ◀────┘ affiliate click-out
                                          Web3Forms ◀── (client-side from ContactForm)
                                          Gumroad   ◀── digital-store links
```

---

## Layer Structure

### Layer 1: Presentation (Pages + Components)
- **Responsibility**: routing, layout, SEO metadata, JSON-LD injection, rendering catalog/blog.
- **Components**: `src/app/**/page.tsx` (server components by default); client islands
  `src/components/{Navbar,ChatWidget,ContactForm,NewsletterSignup}.tsx` and `*Client.tsx` grids.
- **Tech**: Next.js 14.2 App Router, React 18, Tailwind 3.4 + inline hex accents, lucide-react, framer-motion.

### Layer 2: Domain Data + Derivation (`src/lib/`)
- **Responsibility**: single source of truth for content + pure derivation helpers. No side effects.
- **Modules**:
  - `data.ts` (875 lines) — 19 `products[]` + `SOCIAL_LINKS`.
  - `blog.ts` (292) — `blogPosts[]`, `getPost(slug)`; `pid` ↔ `productId`.
  - `digital.ts` — Gumroad digital products (priced).
  - `seo.ts` (86) — `productLd` / `organizationLd` / `breadcrumbLd`, `SITE`, **no-price invariant**.
  - `colors.ts` (66) — `accessibleText()` WCAG-AA accent darkening.
  - `analytics.ts` — typed GA4 event helpers.

### Layer 3: Edge/Serverless API (`src/app/api/`)
- **Responsibility**: the only runtime logic.
  - `chat/route.ts` (309) — Anthropic streaming SSE, keyword product matcher, honesty system prompt, abuse hardening.
  - `subscribe/route.ts` (66) — forward newsletter JSON to Formspree (or `SUBSCRIBE_WEBHOOK`).
- **Tech**: Web `Request`/`Response`, `ReadableStream` SSE, `@anthropic-ai/sdk`.

> Note: contact submission deliberately has **no** server route — it posts client-side to Web3Forms.

---

## Design Patterns Applied
- **Single-source data module** (`data.ts`) — content as typed config; pages derive views. Decouples copy from layout.
- **Server components + client islands** — minimise JS; interactivity only where needed (`'use client'`).
- **Builder/derivation helpers** — `seo.ts` builds JSON-LD; `colors.ts` derives accessible colors; pure, testable.
- **Graceful degradation / fallback** — chat model fallback + no-key canned response (`route.ts:30-32,198`).
- **Guard-clause hardening** — origin allowlist, rate limit, length cap before any LLM call (`route.ts:191-194`).
- **Invariant-by-construction** — `productLd` literally cannot emit a price (Constitution I encoded in code, `seo.ts:3,65`).

---

## Data Flow

### Read flow (product detail — synchronous, static-friendly)
1. Route `/products/[productId]` resolves param (`page.tsx:22`).
2. Look up product in `data.ts`; `notFound()` if missing.
3. Build Product + Breadcrumb JSON-LD via `seo.ts` (no price).
4. Render `ProductDetail` (client island for gallery/CTA), inject metadata + canonical.
5. Affiliate CTA click → GA4 `select_item` → out to AliExpress with `rel="sponsored nofollow"`.

### Chat flow (asynchronous streaming)
1. `ChatWidget` opens → POST/GET `/api/chat` with message + history.
2. Guards: origin allowlist, per-IP rate limit, 1000-char cap (`route.ts:37-65,191`).
3. Keyword matcher selects relevant catalog products (`route.ts:162`) → injected into system prompt context.
4. Anthropic `messages.create({stream:true})` (Haiku; Sonnet fallback) → tokens piped to `ReadableStream` as SSE.
5. No key → friendly canned reply; never 500s.

---

## Technology Stack
| Concern | Choice | Rationale (inferred) |
|---|---|---|
| Framework | Next.js 14.2 App Router | SSG + RSC + file routing; best-in-class SEO; Vercel-native |
| UI | React 18 + Tailwind 3.4 + inline hex | utility speed + per-product accent theming |
| Icons/motion | lucide-react, framer-motion | lightweight icons; subtle animation |
| AI | `@anthropic-ai/sdk`, Claude Haiku 4.5 (Sonnet 4.6 fallback) | cheap 24/7 streaming; quality fallback |
| Data | TypeScript object modules | no DB needed for read-mostly content; zero infra |
| Images | raw `<img>`, `sharp` for asset gen | ADR-0001 (no `next/image`); brand-asset script |
| Email | Formspree (newsletter), Web3Forms (contact) | free tiers, no backend mail infra |
| Testing | Playwright (`@playwright/test`) | e2e smoke incl. compliance assertions |
| Hosting/CI | Vercel + GitHub Actions | gated pipeline, single deployer |

---

## Module Breakdown
| Module | Purpose | Key symbols | Complexity |
|---|---|---|---|
| `lib/data.ts` | catalog source of truth | `products[]`, `SOCIAL_LINKS` | Medium (data) |
| `lib/blog.ts` | blog posts + lookup | `blogPosts[]`, `getPost` | Low |
| `lib/seo.ts` | compliant JSON-LD | `productLd`, `organizationLd`, `breadcrumbLd` | Low |
| `lib/colors.ts` | a11y color derivation | `accessibleText` | Low |
| `api/chat/route.ts` | streaming AI assistant | matcher, guards, SSE | High |
| `api/subscribe/route.ts` | newsletter forward | `POST` | Low |
| `components/ChatWidget.tsx` | chat UI | streaming client | Medium |
| `components/{ContactForm,NewsletterSignup}.tsx` | lead capture | client posts | Low |
| `app/**/page.tsx` (15 routes) | pages + metadata | per-page | Low–Medium |

---

## Regeneration Strategy

### Option 1: Spec-first rebuild (recommended)
1. Start from `spec.md` (intent + compliance invariants).
2. Scaffold Next.js App Router; port `data.ts`/`blog.ts`/`digital.ts` as typed modules.
3. Re-encode invariants in code (`seo.ts` no-price; `colors.ts` AA; affiliate `rel`).
4. Rebuild the two API routes; wire chat hardening from day 1.
5. TDD against `e2e/smoke.spec.ts` acceptance criteria; CI gate before deploy.
- **Timeline**: ~1–2 weeks for one developer (content port dominates).

### Option 2: Incremental improvement (keep running)
- Apply Gaps G1–G6 behind the existing gated pipeline; verify each with Playwright + Lighthouse; ship via Actions.

---

## Improvement Opportunities
- **G1**: optional `next/image` migration for Performance = 100 (revisit ADR-0001).
- **G2**: Upstash Redis cross-instance rate limit for chat.
- **G3**: structured logging + Vercel Analytics on API routes.
- **G4**: CSP Report-Only → enforced after third-party tuning (ADR-0002 follow-through).
- **G5**: prune dead data fields (`reviews`).
- **Ops**: rotate the exposed Vercel token; revoke leaked GitHub PAT.
