# Ibrahim’s Top Picks

Next.js App Router site for Etsy templates, Gumroad toolkits, published books and Shopify Studio.

## Local checks

```sh
npm ci
npm run lint
npm run typecheck
npm run build
```

Cloudflare Pages builds with `npm run build` and serves the static `out/` directory. The production branch is `main`. Cloudflare preview deployments are enabled for branch pushes.
