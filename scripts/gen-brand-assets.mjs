// Generates the circular favicon/apple-touch-icon/og-image from the master brand mark
// (public/images/brand-logo.png), keeping them consistent with the navbar logo (IbrahimLogo).
// Run: node scripts/gen-brand-assets.mjs
import sharp from 'sharp'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const master = join(pub, 'images', 'brand-logo.png')

const circleMask = (size) => Buffer.from(
  `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
)

async function circularBuffer(size) {
  const resized = await sharp(master).resize(size, size).toBuffer()
  const mask = await sharp(circleMask(size)).png().toBuffer()
  return sharp(resized).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
}

await sharp(await circularBuffer(180)).toFile(join(pub, 'apple-touch-icon.png'))
await sharp(await circularBuffer(256)).toFile(join(root, 'src', 'app', 'icon.png'))

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="600" y="470" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="#ffffff" text-anchor="middle">IBRAHIM'S SHOP</text>
  <text x="600" y="528" font-family="Arial, sans-serif" font-size="30" fill="#ffffff" opacity="0.9" text-anchor="middle">Best AliExpress Products — Honestly Reviewed</text>
  <text x="600" y="578" font-family="Arial, sans-serif" font-size="24" fill="#ffffff" opacity="0.7" text-anchor="middle">Free worldwide shipping • 200+ countries</text>
</svg>`

const ogCircle = await circularBuffer(228)
await sharp(Buffer.from(og))
  .composite([{ input: ogCircle, top: 150, left: 486 }])
  .png()
  .toFile(join(pub, 'og-image.png'))

console.log('Generated apple-touch-icon.png, src/app/icon.png, og-image.png from public/images/brand-logo.png')
