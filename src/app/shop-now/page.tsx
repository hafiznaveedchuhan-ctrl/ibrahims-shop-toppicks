import ChannelDirectory from '@/components/ChannelDirectory'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Where to Shop | Ibrahim’s Top Picks',
  description: 'Choose the marketplace or service you need: Amazon paperbacks, Etsy and Gumroad downloads, or Shopify Studio.',
  alternates: { canonical: '/shop-now/' },
}

export default function ShopNow() {
  return (
    <>
      <PageHero eyebrow="Shop" title="Where to shop" intro="Paperbacks ship from Amazon. Templates download instantly from Etsy or Gumroad." />
      <div className="brand-frame lux-body"><ChannelDirectory /></div>
    </>
  )
}
