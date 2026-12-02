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
      <section className="brand-hero">
        <div className="brand-frame brand-section brand-page">
          <h1>Build a Shopify store you can run.</h1>
          <p className="brand-intro">Ibrahim Digital Solutions helps small businesses plan a new storefront, improve an existing theme or move a catalog to Shopify.</p>
          <a href={`mailto:${STUDIO_CONTACT.email}?subject=Shopify%20project%20enquiry`} className="brand-button">Discuss your Shopify project</a>
        </div>
      </section>
      <div className="brand-frame brand-section catalog-detail-body">
        <section>
          <h2>What we can help with</h2>
          <div className="catalog-grid">{offers.map(offer => <article className="catalog-card catalog-copy" key={offer.name}><h3>{offer.name}</h3><p>{offer.description}</p></article>)}</div>
        </section>
        <section>
          <h2>Example project briefs</h2>
          <div className="catalog-grid">
            <article className="catalog-card catalog-copy"><h3>Fashion storefront · demo brief</h3><p>Group a seasonal catalog into collections and plan a cash-on-delivery checkout.</p></article>
            <article className="catalog-card catalog-copy"><h3>Home goods migration · demo brief</h3><p>Map product URLs, check catalog imports and test redirects before cutover.</p></article>
          </div>
        </section>
        <section><h2>From brief to handover</h2><ol>{process.map(step => <li key={step}>{step}</li>)}</ol></section>
        <section><h2>Frequently asked questions</h2>{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
      </div>
    </>
  )
}
