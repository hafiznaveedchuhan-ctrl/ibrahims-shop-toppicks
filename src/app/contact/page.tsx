import Link from 'next/link'
import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = {
  title: 'Contact | Ibrahim’s Top Picks',
  description: 'Get help with a marketplace purchase or enquire about a Shopify project.',
  alternates: { canonical: '/contact/' },
}

export default function Contact() {
  return (
    <section className="brand-frame brand-section brand-page brand-prose">
      <h1>How can we help?</h1>
      <h2>Marketplace purchases</h2>
      <p>For order, download or delivery help, open your order on the marketplace where you bought the item. Include the product name and order reference if you email us.</p>
      <h2>Shopify projects</h2>
      <p>Tell us what you sell, what you want to improve, and your target launch date.</p>
      <div className="brand-actions">
        <a className="brand-button" href={`mailto:${SOCIAL_LINKS.email}`}>Email Ibrahim’s Top Picks</a>
        <Link className="brand-button secondary" href="/shopify-studio/">View Shopify services</Link>
      </div>
    </section>
  )
}
