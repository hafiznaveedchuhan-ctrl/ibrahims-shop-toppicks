import { test, expect } from '@playwright/test'

// Third-party scripts (GA, chat, forms) can log benign console noise — ignore those.
const isAppError = (t: string) =>
  !/favicon|gtag|googletagmanager|google-analytics|web3forms|formspree|gumroad|net::ERR|Failed to load resource/i.test(t)

test('home renders, brand title, no app console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error' && isAppError(m.text())) errors.push(m.text())
  })
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('/')
  await expect(page).toHaveTitle(/IBRAHIM/i)
  expect(errors, errors.join('\n')).toEqual([])
})

test('affiliate links are FTC/SEO compliant (sponsored nofollow)', async ({ page }) => {
  await page.goto('/')
  const rels = await page.$$eval('a[href*="s.click.aliexpress.com"]', (els) =>
    els.map((e) => e.getAttribute('rel') || ''),
  )
  expect(rels.length).toBeGreaterThan(0)
  for (const r of rels) {
    expect(r).toContain('sponsored')
    expect(r).toContain('nofollow')
  }
})

test('product page emits Product schema with NO price (Constitution I)', async ({ page }) => {
  await page.goto('/products/led-face-mask')
  const lds = await page.$$eval('script[type="application/ld+json"]', (els) =>
    els.map((e) => e.textContent || ''),
  )
  const product = lds.find((t) => t.includes('"Product"'))
  expect(product, 'Product JSON-LD present').toBeTruthy()
  expect(product).toContain('AggregateRating')
  expect(product).not.toMatch(/"price"\s*:/)
  expect(product).not.toMatch(/"priceCurrency"\s*:/)
})

test('security headers present', async ({ page }) => {
  const resp = await page.goto('/')
  const h = resp!.headers()
  expect(h['x-frame-options']).toBe('SAMEORIGIN')
  expect(h['x-content-type-options']).toBe('nosniff')
  expect(h['referrer-policy']).toBeTruthy()
})

test('chat widget opens', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /open chat/i }).click()
  await expect(page.getByText(/Ibrahim/i).first()).toBeVisible()
})

test('key public pages return 200', async ({ page }) => {
  for (const p of ['/products', '/about', '/contact', '/blog', '/digital-store', '/shopify-studio', '/promotions', '/shop-now', '/reviews', '/lookbook']) {
    const r = await page.goto(p)
    expect(r!.status(), `GET ${p}`).toBe(200)
  }
})

test('shopify-studio renders services + ProfessionalService schema, external CTAs safe', async ({ page }) => {
  await page.goto('/shopify-studio')
  await expect(page.getByRole('heading', { name: /Shopify Stores That Sell/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Shopify Solutions for Every Business/i })).toBeVisible()
  const lds = await page.$$eval('script[type="application/ld+json"]', (els) => els.map((e) => e.textContent || ''))
  expect(lds.some((t) => t.includes('"ProfessionalService"')), 'ProfessionalService JSON-LD present').toBeTruthy()
  // External CTAs (WhatsApp/LinkedIn/Upwork) inside the page content must open safely and are
  // NOT affiliate links (scope to #main-content to exclude the global footer's affiliate links).
  const rels = await page.$$eval('#main-content a[target="_blank"][href^="http"]', (els) => els.map((e) => e.getAttribute('rel') || ''))
  expect(rels.length).toBeGreaterThan(0)
  for (const r of rels) {
    expect(r).toContain('noopener')
    expect(r).toContain('noreferrer')
    expect(r).not.toContain('sponsored')
  }
})

test('favicon and PWA/social assets are served', async ({ page }) => {
  for (const a of ['/icon.svg', '/manifest.json', '/og-image.png', '/apple-touch-icon.png', '/sitemap.xml']) {
    const r = await page.request.get(a)
    expect(r.status(), `GET ${a}`).toBe(200)
  }
})
