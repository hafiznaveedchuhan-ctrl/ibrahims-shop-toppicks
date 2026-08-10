import EtsyClient from './EtsyClient'

export const metadata = {
  title: 'Etsy Digital Shop — Printables & Trackers | IBRAHIM’S SHOP',
  description: 'Instant-download digital printables and trackers from IBRAHIM’S SHOP on Etsy: migraine, PCOS, ADHD, chronic-illness and pet health trackers, the Authentic Achar Bible recipe cookbook, Fitness Coach Instagram templates, plus planners, wall art and party printables.',
  alternates: { canonical: '/etsy' },
}

export default function Page() {
  return <EtsyClient />
}
