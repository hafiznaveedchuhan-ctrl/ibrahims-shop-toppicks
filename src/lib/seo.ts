export const SITE = 'https://ibrahimtoppicks.com'
const ORG_NAME = "Ibrahim's Top Picks"
const LOGO = `${SITE}/og-top-picks.png`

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
