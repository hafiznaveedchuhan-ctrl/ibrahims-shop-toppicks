import PageHero from '@/components/PageHero'
import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = { alternates: { canonical: "/terms/" }, title: 'Terms of Service | Ibrahim’s Top Picks', description: 'The terms for using the Ibrahim’s Top Picks website.' }

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" intro="Last updated: December 2026" />
      <div className="brand-frame lux-body"><div className="lux-panel lux-prose">

        <h2>Acceptance</h2>
        <p>By using Ibrahim’s Top Picks you agree to these terms. If you do not agree, please do not use the site.</p>

        <h2>What this site is</h2>
        <p>This site introduces our products and services. For purchases made on a marketplace, its checkout, delivery and support terms apply.</p>

        <h2>Pricing & availability</h2>
        <p>Check the current price, availability and purchase terms on the marketplace listing before buying.</p>

        <h2>No guarantees</h2>
        <p>Our templates, planners and books are organising tools. They do not give medical, financial, legal or religious advice, and we make no promise about results. Each purchase is made on the marketplace you choose (Amazon, Etsy or Gumroad) under its own terms.</p>

        <h2>Intellectual property</h2>
        <p>The site’s text, product designs, images and branding belong to Ibrahim’s Top Picks. Amazon, Etsy, Gumroad and Shopify are trademarks of their owners.</p>

        <h2>Contact</h2>
        <p>Email <a href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a> with any questions.</p>
      </div></div>
    </>
  )
}
