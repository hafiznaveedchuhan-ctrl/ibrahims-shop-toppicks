// In-place image re-compression (FR-014 / ADR-0001 refinement).
// Keeps raw <img> usage and EXISTING filenames (zero reference breakage — safer than the
// rename+cache-bust originally sketched in ADR-0001). Only downscales/recompresses files that
// actually benefit; never upscales. Run: node scripts/compress-images.mjs
import sharp from 'sharp'
import { readdir, stat, rename } from 'fs/promises'
import { join, extname } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const dir = join(root, 'public', 'images')
const MAX_W = 1200
const Q = 80
const MIN_BYTES = 120 * 1024 // skip files already small

const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png)$/i.test(f))
let before = 0
let after = 0
let touched = 0

for (const f of files) {
  const p = join(dir, f)
  const sizeBefore = (await stat(p)).size
  before += sizeBefore
  const ext = extname(f).toLowerCase()
  const meta = await sharp(p).metadata()
  const needsResize = (meta.width ?? 0) > MAX_W
  if (sizeBefore < MIN_BYTES && !needsResize) {
    after += sizeBefore
    continue // already lean
  }
  let pipe = sharp(p).rotate()
  if (needsResize) pipe = pipe.resize({ width: MAX_W, withoutEnlargement: true })
  pipe = ext === '.png'
    ? pipe.png({ quality: Q, compressionLevel: 9, palette: true })
    : pipe.jpeg({ quality: Q, mozjpeg: true })
  const tmp = p + '.tmp'
  await pipe.toFile(tmp)
  const sizeAfter = (await stat(tmp)).size
  // Only adopt the recompressed file if it is actually smaller.
  if (sizeAfter < sizeBefore) {
    await rename(tmp, p)
    after += sizeAfter
    touched++
  } else {
    const { unlink } = await import('fs/promises')
    await unlink(tmp)
    after += sizeBefore
  }
}

const mb = (b) => (b / 1024 / 1024).toFixed(2) + ' MB'
const pct = (((before - after) / before) * 100).toFixed(1)
console.log(`Files: ${files.length} | recompressed: ${touched}`)
console.log(`Before: ${mb(before)}  After: ${mb(after)}  Saved: ${pct}%`)
