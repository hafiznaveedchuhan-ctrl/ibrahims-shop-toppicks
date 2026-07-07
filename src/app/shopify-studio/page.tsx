import ShopifyStudioClient from './ShopifyStudioClient'
import { SITE, professionalServiceLd, breadcrumbLd } from '@/lib/seo'
import { STUDIO, STUDIO_CONTACT, services } from '@/lib/studio'

export const metadata = {
  title: 'Shopify Studio — Shopify Store Development & AI Builds | IBRAHIM’S SHOP',
  description:
    'Ibrahim Digital Solutions builds Shopify stores that sell — COD/dropshipping setup, WooCommerce→Shopify migration, headless Next.js storefronts, and Claude-powered AI features. Official Shopify Partner serving US/UK/CA/UAE.',
  alternates: { canonical: '/shopify-studio' },
}

const lowPrice = Math.min(...services.map((s) => s.priceFrom))

export default function Page() {
  const serviceLd = professionalServiceLd({
    name: `${STUDIO.brand} — Shopify Studio`,
    description: STUDIO.blurb,
    url: `${SITE}/shopify-studio`,
    areaServed: ['US', 'UK', 'CA', 'UAE', 'PK'],
    sameAs: [STUDIO_CONTACT.linkedin, STUDIO_CONTACT.upwork],
    lowPrice,
  })
  const crumbs = breadcrumbLd([
    { name: 'Home', url: SITE },
    { name: 'Shopify Studio', url: `${SITE}/shopify-studio` },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <ShopifyStudioClient />
    </>
  )
}
