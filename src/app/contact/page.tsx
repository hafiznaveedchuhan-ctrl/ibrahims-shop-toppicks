import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = {
  title: 'Contact | Ibrahim’s Top Picks',
  description: 'Contact Ibrahim’s Top Picks for help with Etsy downloads, Gumroad toolkits or Amazon KDP planners, or ask about a Shopify Studio project.',
  alternates: { canonical: '/contact/' },
}

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="How can we help?" intro="Questions about a template, a book or a Shopify project? Here is the fastest way to reach us." />
      <div className="brand-frame lux-body">
        <div className="lux-grid">
          <div className="lux-tile"><h3>Marketplace purchases</h3><p>For order, download or delivery help, open your order on Amazon, Etsy or Gumroad, where you bought the item. If you email us, include the product name and order reference.</p></div>
          <div className="lux-tile"><h3>Shopify projects</h3><p>Tell us what you sell, what you want to improve and your target launch date.</p><Link className="lux-link" href="/shopify-studio/">View Shopify services →</Link></div>
          <div className="lux-tile"><h3>Follow along</h3><p>New products and short videos on YouTube, Pinterest and Instagram.</p>
            <div className="lux-chips"><a href={SOCIAL_LINKS.youtube} rel="noopener" target="_blank">YouTube</a><a href={SOCIAL_LINKS.pinterest} rel="noopener" target="_blank">Pinterest</a><a href={SOCIAL_LINKS.instagram} rel="noopener" target="_blank">Instagram</a></div></div>
        </div>
        <div className="lux-actions"><a className="lux-btn lux-btn-gold" href={`mailto:${SOCIAL_LINKS.email}`}>Email Ibrahim’s Top Picks</a></div>
      </div>
    </>
  )
}

