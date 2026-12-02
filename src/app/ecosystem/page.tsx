import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata = {
  title: 'Shop & Studio Directory | Ibrahim’s Top Picks',
  description: 'Find our Etsy templates, Gumroad toolkits, published books and Shopify Studio.',
  alternates: { canonical: '/ecosystem/' },
}

export default function Ecosystem() {
  return <section className="brand-frame brand-section brand-page"><h1>Shop &amp; Studio Directory</h1><ChannelDirectory /></section>
}
