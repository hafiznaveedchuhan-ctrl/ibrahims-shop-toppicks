// JSON-LD builders (FR-004, FR-005, FR-006). Single source of truth for structured data.
//
// CONSTITUTION PRINCIPLE I (no AliExpress prices): productLd MUST NOT emit any price value.
// `offers` carries ONLY url + availability — never `price`/`priceCurrency` with a value.

export const SITE = 'https://ibrahims-shop-toppicks.pages.dev'
const ORG_NAME = "IBRAHIM'S SHOP"
const LOGO = `${SITE}/og-image.png`

export function abs(path?: string): string | undefined {
  if (!path) return undefined
  if (path.startsWith('http')) return path
  return SITE + (path.startsWith('/') ? path : '/' + path)
}

/** Organization schema for the root layout. */
export function organizationLd(sameAs: string[] = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG_NAME,
    url: SITE,
    logo: LOGO,
    sameAs: sameAs.filter(Boolean),
  }
}

type ProductLike = {
  name: string
  description?: string
  tagline?: string
  category?: string
  rating?: number
  reviews?: number
  images?: string[]
  productId: string
  affiliateLink?: string
}

/**
 * Product schema with aggregateRating (from EXISTING marketplace data) + brand + Breadcrumb-ready.
 * NO price is emitted anywhere (Constitution Principle I); offers has only url + availability.
 */
export function productLd(p: ProductLike) {
  const image = abs(p.images?.[0])
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: image ? [image] : undefined,
    description: (p.description || p.tagline || '').slice(0, 300),
    category: p.category,
    brand: { '@type': 'Brand', name: 'AliExpress' },
    url: `${SITE}/products/${p.productId}`,
    ...(p.rating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: p.rating,
            reviewCount: p.reviews ?? undefined,
            bestRating: 5,
          },
        }
      : {}),
    // NO price (Constitution I): only link-out + availability.
    offers: {
      '@type': 'Offer',
      url: `${SITE}/products/${p.productId}`,
      availability: 'https://schema.org/InStock',
    },
  }
}

/**
 * ProfessionalService schema for the /shopify-studio services page (feature 003).
 * These are the project's OWN services (Shopify store building) — a price RANGE is allowed here,
 * unlike AliExpress products (Constitution I applies to AliExpress products only).
 */
export function professionalServiceLd(opts: {
  name: string
  description: string
  url: string
  areaServed?: string[]
  sameAs?: string[]
  lowPrice?: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: opts.name,
    description: opts.description.slice(0, 300),
    url: opts.url,
    image: LOGO,
    provider: { '@type': 'Organization', name: ORG_NAME, url: SITE },
    areaServed: opts.areaServed,
    sameAs: (opts.sameAs || []).filter(Boolean),
    ...(opts.lowPrice
      ? { offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: opts.lowPrice, url: opts.url } }
      : {}),
  }
}

/** BreadcrumbList builder. items: ordered [{name, url}]. */
export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  }
}
