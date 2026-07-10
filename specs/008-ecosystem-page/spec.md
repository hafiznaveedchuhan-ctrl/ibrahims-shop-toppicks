# Spec 008 — Ecosystem Page

## Goal
A strong /ecosystem page explaining what Ibrahim's Shop is, how to use it and its advantages,
featuring the NotebookLM video, the 2026 ecosystem deck and the featured article.

## Scope
- `src/app/ecosystem/page.tsx` + `EcosystemClient.tsx`
- `public/media/` — overview mp4 (480p) + poster, ecosystem deck pdf (compressed), article pdf
- `src/components/Navbar.tsx` + `src/app/sitemap.ts`

## Requirements
1. Hero + embedded `<video>` (poster, controls, preload=metadata).
2. Four pillars: Trust & Global Infrastructure; Health, Beauty & Wellness; Smart Living & Aesthetic
   Trends; Digital Systems & Services.
3. "How to use it" 4-step strip + resources cards (deck download, article) + CTA to /products and /etsy.
4. Media under Cloudflare 25 MiB/file limit; static-export safe; no NUL bytes; balanced structure.
5. Nav + sitemap updated; no route 404s.

## Acceptance
- /ecosystem builds in static export; CI green.
- Video plays; both PDFs open; nav shows "Ecosystem".
