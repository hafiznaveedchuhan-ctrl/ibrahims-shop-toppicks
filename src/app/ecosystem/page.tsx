import EcosystemClient from './EcosystemClient'

export const metadata = {
  title: 'What is Ibrahim’s Shop? — The 2026 Ecosystem | IBRAHIM’S SHOP',
  description: 'Ibrahim’s Shop is a curated 2026 lifestyle & tech ecosystem: verified trending products, health & beauty tech, smart-living finds, plus digital tools, Etsy printables and Shopify services. Watch the overview and explore.',
  alternates: { canonical: '/ecosystem' },
}

export default function Page() {
  return <EcosystemClient />
}
