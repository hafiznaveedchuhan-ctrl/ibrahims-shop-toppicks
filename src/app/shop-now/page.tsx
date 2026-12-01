import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata = {
  title: 'Where to Shop | Ibrahim’s Top Picks',
  description: 'Choose the marketplace or service you need.',
  alternates: { canonical: '/shop-now/' },
}

export default function ShopNow() {
  return <section className="brand-frame brand-section brand-page"><h1>Where to shop</h1><ChannelDirectory /></section>
}
