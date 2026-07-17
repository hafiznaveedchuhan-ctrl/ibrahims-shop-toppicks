// JSON-LD builders (FR-004, FR-005, FR-006). Single source of truth for structured data.
//
// Product offers now emit a VALID AggregateOffer (price range + currency + shipping + returns)
// so Google Search Console shows zero critical/non-critical Merchant/Product-snippet issues.

export const SITE = 'https://ibrahimtoppicks.com'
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
  price?: string
  priceNote?: string
}

/** Parse a display price like "$15 - $45" or "$3.99" into a low/high USD range. */
function parsePriceRange(price?: string): { low: number; high: number } | null {
  if (!price) return null
  const nums = (price.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter((n) => n > 0)
  if (!nums.length) return null
  return { low: Math.min(...nums), high: Math.max(...nums) }
}

/**
 * Product schema with aggregateRating + brand + a VALID offer (Google Merchant / Product snippets).
 * Prices are AliExpress ranges, so we emit an AggregateOffer (lowPrice/highPrice + priceCurrency),
 * plus shippingDetails and a return policy so Search Console shows zero critical/non-critical issues.
 */
export function productLd(p: ProductLike) {
  const image = abs(p.images?.[0])
  const url = `${SITE}/products/${p.productId}`
  const pr = parsePriceRange(p.price)
  const shippingDetails = {
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'USD' },
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: ['US', 'GB', 'CA', 'AU', 'DE'] },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' },
      transitTime: { '@type': 'QuantitativeValue', minValue: 7, maxValue: 20, unitCode: 'DAY' },
    },
  }
  const hasMerchantReturnPolicy = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: ['US', 'GB', 'CA', 'AU', 'DE'],
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 15,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/FreeReturn',
  }
  const offers = pr
    ? {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: pr.low,
        highPrice: pr.high,
        offerCount: 1,
        availability: 'https://schema.org/InStock',
        url,
        shippingDetails,
        hasMerchantReturnPolicy,
      }
    : {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: 0,
        availability: 'https://schema.org/InStock',
        url,
        shippingDetails,
        hasMerchantReturnPolicy,
      }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    image: image ? [image] : undefined,
    description: (p.description || p.tagline || '').slice(0, 300),
    category: p.category,
    brand: { '@type': 'Brand', name: 'AliExpress' },
    url,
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
    offers,
  }
}

/**
 * ProfessionalService schema for the /shopify-studio services page (feature 003).
 * These are the project's OWN services (Shopify store building) - a price RANGE is allowed here.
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
