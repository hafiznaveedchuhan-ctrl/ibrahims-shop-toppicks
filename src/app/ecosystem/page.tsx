import ChannelDirectory from '@/components/ChannelDirectory'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Shop & Studio Directory | Ibrahim’s Top Picks',
  description: 'Find our Etsy templates, Gumroad downloads, paperback books on Amazon and Shopify Studio.',
  alternates: { canonical: '/ecosystem/' },
}

export default function Ecosystem() {
  return (
    <>
      <PageHero eyebrow="Directory" title="Shop & Studio Directory" intro="Everything we make, in one place. Pick where you want to shop." />
      <div className="brand-frame lux-body"><ChannelDirectory /></div>
    </>
  )
}
