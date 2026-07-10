# ADR 0009 — Ecosystem / "What is Ibrahim's Shop?" Page (/ecosystem)

- Status: Accepted
- Date: 2026-07-10

## Context

The owner produced brand explainer assets in NotebookLM (a video overview, a 2026 ecosystem
slide deck, and a featured lifestyle article) and wants a single strong page that answers
"What is Ibrahim's Shop, how do I use it, and why?" — with those assets embedded.

## Decision

1. Add route **/ecosystem** (`page.tsx` + `EcosystemClient.tsx`) with original English copy:
   hero, embedded overview video, four ecosystem pillars, a "how to use it" strip, a resources
   section, and a CTA.
2. Media lives in `public/media/`:
   - `ibrahim-overview.mp4` — the NotebookLM overview, transcoded to 480p (28 MB -> 4.7 MB) with a
     JPEG poster, so it stays well under Cloudflare Pages' 25 MiB per-file limit and loads fast.
   - `ibrahim-2026-ecosystem.pdf` — the ecosystem deck, Ghostscript-compressed 14 MB -> 1.2 MB.
   - `living-room-luxury-spa-2026.pdf` — the featured article.
3. Copy is in English (site's audience is USA/UK/EU); the deck/video are offered as-is
   (deck is Urdu) via the video player and download cards.
4. Add "Ecosystem" to the navbar (mobile list + More dropdown) and to sitemap.ts.

## Consequences

- New indexable brand page; visitors understand the whole offer in one place.
- ~6 MB of media added to the repo (video + PDFs), all under Cloudflare limits.
- If the owner later uploads the video to YouTube, the `<video>` block can be swapped for a
  YouTube embed to save bandwidth.
