import PageHero from '@/components/PageHero'
import { STUDIO_CONTACT } from '@/lib/studio'

export const metadata = {
  title: 'Shopify Studio | Ibrahim’s Top Picks',
  description: 'Shopify store setup, theme customization and migration planning from Ibrahim Digital Solutions.',
  alternates: { canonical: '/shopify-studio/' },
}

const offers = [
  { name: 'Launch a store', description: 'Plan store structure, configure your theme and product collections, and review the checkout and shipping setup before launch.' },
  { name: 'Improve an existing store', description: 'Scope theme sections, navigation and product-page improvements around your existing catalog and operating needs.' },
  { name: 'Migrate to Shopify', description: 'Map catalogs and URLs, agree on data and redirect requirements, and validate a staged migration before cutover.' },
]
const process = ['Share your store URL, catalog size and goal.', 'Agree on scope, timeline, price and acceptance checks.', 'Review the work in staging and approve the handover.']
const questions = [
  ['What should I include in my brief?', 'Share what you sell, your current platform, the changes you need and your desired launch date.'],
  ['How is a project priced?', 'Pricing depends on the agreed scope, catalog complexity and third-party costs. You receive an estimate before work begins.'],
  ['Can I review changes before launch?', 'Yes. The project plan will identify what you can review in staging and who approves the production cutover.'],
]

export default function ShopifyStudio() {
  return (
    <>
      <PageHero eyebrow="Shopify Studio" title="Build a Shopify store you can run." intro="Ibrahim Digital Solutions helps small businesses plan a new storefront, improve an existing theme or move a catalog to Shopify.">
        <div className="lux-actions"><a href={`mailto:${STUDIO_CONTACT.email}?subject=Shopify%20project%20enquiry`} className="lux-btn lux-btn-gold">Discuss your Shopify project</a></div>
      </PageHero>
      <div className="brand-frame lux-body">
        <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Services</p><h2>What we can help with</h2></div>
          <div className="lux-grid">{offers.map(offer => <article className="lux-tile" key={offer.name}><h3>{offer.name}</h3><p>{offer.description}</p></article>)}</div>
        </section>
        <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Examples</p><h2>Example project briefs</h2></div>
          <div className="lux-grid">
            <article className="lux-tile"><h3>Fashion storefront · demo brief</h3><p>Group a seasonal catalog into collections and plan a cash-on-delivery checkout.</p></article>
            <article className="lux-tile"><h3>Home goods migration · demo brief</h3><p>Map product URLs, check catalog imports and test redirects before cutover.</p></article>
          </div>
        </section>
        <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Process</p><h2>From brief to handover</h2></div>
          <ol className="lux-steps">{process.map(step => <li key={step}>{step}</li>)}</ol>
        </section>
        <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Questions</p><h2>Frequently asked questions</h2></div>
          <div className="lux-faq">{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      </div>
    </>
  )
}
