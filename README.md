<div align="center">

# 🛍️ IBRAHIM'S SHOP — AliExpress Affiliate Store

### Premium, hand-picked AliExpress products that solve real problems — curated for USA · UK · Germany · Canada · Korea & 200+ countries.

[![Live Site](https://img.shields.io/badge/🌐_Live-ibrahims--shop--toppicks.pages.dev-7c3aed?style=for-the-badge)](https://ibrahims-shop-toppicks.pages.dev)
[![Deployed on Cloudflare Pages](https://img.shields.io/badge/Deployed_on-Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![CI](https://img.shields.io/badge/CI-lint_·_typecheck_·_build-2ea44f?style=for-the-badge&logo=githubactions&logoColor=white)](../../actions)

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Static Export](https://img.shields.io/badge/Static_Export-out%2F-informational?style=flat-square)](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)

**🌐 Live:** **[ibrahims-shop-toppicks.pages.dev](https://ibrahims-shop-toppicks.pages.dev)**

</div>

---

## 📖 About

**IBRAHIM'S SHOP** is a fast, fully-static **AliExpress affiliate storefront**. It curates and
reviews 19+ trending products — beauty tech, wellness gadgets, home & lifestyle — and links out to
AliExpress, earning affiliate commission. It does **not** sell or ship anything itself; all checkout
happens on AliExpress under full Buyer Protection.

The site doubles as a **hub**: alongside AliExpress picks it links to digital products (Gumroad),
a Shopify store-building service, and the owner's social channels — one destination, multiple
earning streams from the same traffic.

> ⚡ **Migrated to Cloudflare Pages** (from Vercel) via Next.js **static export** — commercial /
> affiliate use allowed, unlimited bandwidth, global edge CDN. See [`ADR-0006`](history/adr/0006-cloudflare-pages-static-export-migration.md).

---

## ✨ Features

- 🛍️ **19+ curated AliExpress products** — each with a dedicated, conversion-focused review page
- 🎯 **Single clear CTA per product** — "Buy on AliExpress" (top, mid, bottom + sticky mobile)
- 💸 **Multiple monetization** — AliExpress affiliate · Gumroad digital store · Shopify Studio service
- 🔍 **SEO-first** — per-page canonical, sitemap, robots, Open Graph & Twitter cards, JSON-LD
- 🛡️ **Compliance built-in** — FTC/ASA affiliate disclosure, `rel="nofollow sponsored"`, no fake prices
- 📱 **Fully responsive**, mobile-first, accessible
- ⚡ **100% static** — instant loads from Cloudflare's global edge
- 🔐 **Security headers** via Cloudflare `_headers`

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | **Next.js 14** (App Router) · static export (`output: 'export'`) |
| Language | **TypeScript 5** · React 18 |
| Styling | **Tailwind CSS 3.4** · lucide-react icons |
| Hosting | **Cloudflare Pages** (Git integration → auto-deploy) |
| CI | GitHub Actions — lint · typecheck · static build gate |
| Analytics | Google Analytics (gtag) |

---

## 📂 Project Structure

```
src/
├─ app/                  # App Router pages (home, products/[id], blog/[slug], digital-store, …)
├─ components/           # Navbar, Footer, ChatWidget, NewsletterSignup, …
└─ lib/                  # seo.ts, analytics.ts, features.ts (feature flags)
public/                  # images, _headers (security), og-image
specs/                   # Spec-driven feature specs (001–004)
history/adr/             # Architecture Decision Records (0001–0006)
.specify/                # Constitution + templates
deferred/api/            # Chat + subscribe routes (re-enabled in a later feature)
```

---

## 🚀 Local Development

```bash
npm ci
npm run dev        # http://localhost:3000
```

Build the static site locally:

```bash
npm run build      # outputs static site to ./out
```

---

## ☁️ Deployment (Cloudflare Pages)

Auto-deploys on every push to `main` via Cloudflare Pages Git integration.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | `20` |
| Production branch | `main` |

---

## 🧭 Spec-Driven Development

This repo follows a **constitution-governed, spec-driven** workflow — every change flows through a
spec → plan → tasks → ADR before implementation:

- 📜 [`Constitution`](.specify/memory/constitution.md) — 8 governing principles (honest pricing, affiliate transparency, deploy integrity, verify-live…)
- 📁 [`specs/`](specs/) — feature specifications (001 enhancement · 002 CI/CD · 003 Shopify Studio · **004 Cloudflare migration**)
- 🏛️ [`history/adr/`](history/adr/) — Architecture Decision Records (0001–0006)

---

## 🔗 Links

- 🌐 **Website:** [ibrahims-shop-toppicks.pages.dev](https://ibrahims-shop-toppicks.pages.dev)
- 📌 **Pinterest:** [TheDealsDetective](https://www.pinterest.com/hafiznaveedu/)
- ▶️ **YouTube:** [@HAFIZNAVEEDCHUHAN](https://www.youtube.com/@HAFIZNAVEEDCHUHAN)
- 🎵 **TikTok:** [@hafiznaveedchuhan](https://www.tiktok.com/@hafiznaveedchuhan)
- 🛒 **Digital Store (Gumroad):** [naveedster65.gumroad.com](https://naveedster65.gumroad.com)

---

## 📋 Affiliate Disclosure

IBRAHIM'S SHOP participates in the AliExpress Affiliate Programme and earns a small commission from
qualifying purchases **at no extra cost to you**. Star ratings shown are indicative of AliExpress
listings and may change — please verify live reviews and ratings on AliExpress before buying.

---

<div align="center">

**Built by [Hafiz Naveed Uddin](https://www.youtube.com/@HAFIZNAVEEDCHUHAN)** · Agentic AI Developer, Karachi 🇵🇰
© 2026 IBRAHIM'S SHOP

</div>
