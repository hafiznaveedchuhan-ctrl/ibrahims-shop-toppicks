// Generates branded social/PWA assets from the "IS" Badge logo (FR-008 / ADR-0004).
// Run: node scripts/gen-brand-assets.mjs  (requires: npm i -D sharp)
// Keeps og-image.png, apple-touch-icon.png consistent with the navbar logo + favicon.
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')

const GRAD = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#7c3aed"/><stop offset="0.55" stop-color="#f43f5e"/><stop offset="1" stop-color="#f59e0b"/>
</linearGradient>`

// Badge "IS" mark, parameterised by size+radius so favicon/icon/og all match.
const badge = (s, r) => `
  <rect x="0" y="0" width="${s}" height="${s}" rx="${r}" fill="url(#g)"/>
  <rect x="0" y="0" width="${s}" height="${s * 0.48}" rx="${r}" fill="#ffffff" opacity="0.20"/>
  <text x="${s / 2}" y="${s * 0.70}" font-family="Georgia, serif" font-size="${s * 0.48}" font-weight="700" fill="#ffffff" text-anchor="middle">IS</text>`

const appleIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><defs>${GRAD}</defs>${badge(180, 40)}</svg>`

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>${GRAD}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g transform="translate(486,150)">${badge(228, 56)}</g>
  <text x="600" y="470" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="#ffffff" text-anchor="middle">IBRAHIM'S SHOP</text>
  <text x="600" y="528" font-family="Arial, sans-serif" font-size="30" fill="#ffffff" opacity="0.9" text-anchor="middle">Best AliExpress Products — Honestly Reviewed</text>
  <text x="600" y="578" font-family="Arial, sans-serif" font-size="24" fill="#ffffff" opacity="0.7" text-anchor="middle">Free worldwide shipping • 200+ countries</text>
</svg>`

await sharp(Buffer.from(appleIcon)).png().toFile(join(pub, 'apple-touch-icon.png'))
await sharp(Buffer.from(og)).png().toFile(join(pub, 'og-image.png'))
console.log('Generated public/apple-touch-icon.png (180x180) + public/og-image.png (1200x630) from IS Badge')
