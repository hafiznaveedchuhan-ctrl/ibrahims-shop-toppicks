/** @type {import('next').NextConfig} */
// ADR-0006: Static export for Cloudflare Pages.
// - output:'export' produces a fully static `out/` (no server runtime).
// - Security headers are served via `public/_headers` (Next headers() does NOT run for export).
// - Deferred API routes (chat, subscribe) live in `deferred/` and are excluded from the build.
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};
export default nextConfig;
