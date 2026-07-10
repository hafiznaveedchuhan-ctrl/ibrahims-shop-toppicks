import EtsyClient from './EtsyClient'

export const metadata = {
  title: 'Etsy Shop — Printables & Trackers | IBRAHIM’S SHOP',
  description: 'Instant-download digital printables and trackers from IBRAHIM’S SHOP on Etsy: migraine, PCOS, ADHD, chronic-illness and pet health trackers, plus planners, wall art, Canva templates and party printables.',
  alternates: { canonical: '/etsy' },
}

export default function Page() {
  return <EtsyClient />
}
