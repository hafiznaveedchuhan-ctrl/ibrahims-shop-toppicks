// Accessibility helper: derive a WCAG-AA compliant text colour from a brand/accent hex.
//
// Many product `accent` colours (rose #f43f5e, violet #8b5cf6, amber #f59e0b, sky
// #0ea5e9, emerald #10b981 …) look great as fills/borders/icons but FAIL colour-contrast
// when used as small text on a white background (they sit at ~2–4 : 1, below the 4.5 : 1
// AA threshold). Rather than duplicate a hand-tuned "text shade" on all 19 products, we
// darken the accent at render time until it clears the required ratio — keeping the hue,
// fixing the contrast. Used only for text-on-white spots; `accent` itself stays bright for
// fills. See Lighthouse a11y audit (Initiative 002).

const cache = new Map<string, string>()

function parseHex(hex: string): [number, number, number] {
  const h = hex.replace('#', '').trim()
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]
}

function toHex(rgb: [number, number, number]): string {
  return '#' + rgb.map((c) => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, '0')).join('')
}

function relLuminance([r, g, b]: [number, number, number]): number {
  const f = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

// Contrast ratio of `rgb` against white (#fff).
function contrastOnWhite(rgb: [number, number, number]): number {
  const L = relLuminance(rgb)
  return (1.0 + 0.05) / (L + 0.05)
}

/**
 * Return an accessible variant of `hex` for use as text on white.
 * @param large pass true for large text (≥24px, or ≥18.66px bold) where AA needs only 3:1;
 *              defaults to the small-text 4.5:1 target.
 */
export function accessibleText(hex: string, large = false): string {
  // Targets carry a safety margin above the bare WCAG-AA thresholds (4.5 / 3.0) because
  // these colours often render on a faint accentLight tint (e.g. #fff1f2), not pure white —
  // measuring against white alone lands ~0.1–0.3 short. The margin clears AA on the tint too.
  const target = large ? 3.5 : 5.1
  const key = `${hex}|${target}`
  const hit = cache.get(key)
  if (hit) return hit

  let rgb: [number, number, number]
  try {
    rgb = parseHex(hex)
  } catch {
    return hex
  }

  let guard = 0
  while (contrastOnWhite(rgb) < target && guard < 40) {
    rgb = [rgb[0] * 0.92, rgb[1] * 0.92, rgb[2] * 0.92]
    guard++
  }
  const out = toHex(rgb)
  cache.set(key, out)
  return out
}
