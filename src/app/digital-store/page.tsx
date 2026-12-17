import Link from 'next/link'
import PageHero from '@/components/PageHero'
import data from '@/data/etsyProducts.json'

export const metadata = {
  title: 'Digital Downloads on Gumroad | Ibrahim’s Top Picks',
  description: 'Buy our spreadsheet templates, printable planners and money and health bundles on Gumroad: instant download, Google Sheets and Excel.',
  alternates: { canonical: '/digital-store/' },
}

const G = 'https://naveedster65.gumroad.com/l/'
const bundles = [
  { slug: 'health-tracker-bundle', name: 'Health Tracker Bundle', price: 15.99, about: 'Blood Pressure Log + Symptom & Medication Tracker + Migraine Tracker, for Google Sheets, Excel and print.', img: 'blood-pressure-log' },
  { slug: 'money-planner-bundle', name: 'Money Planner Bundle', price: 17.99, about: '2027 Budget Planner + Debt Payoff Tracker + Christmas Gift Tracker, for Google Sheets and Excel.', img: 'budget-planner-2027' },
]
// Gumroad slug, Gumroad price, matching template page on this site
const items: [string, number, string][] = [
  ['2027-budget-planner', 14.99, 'budget-planner-2027'], ['debt-payoff-tracker', 7.99, 'debt-payoff-tracker'], ['christmas-gift-tracker', 3.99, 'christmas-gift-tracker-spreadsheet'],
  ['client-tracker-crm', 9.99, 'client-tracker-crm-spreadsheet'], ['inventory-tracker-spreadsheet', 9.99, 'inventory-spreadsheet'], ['rental-property-spreadsheet', 9.99, 'rental-property-spreadsheet'],
  ['assignment-tracker', 7.99, 'assignment-tracker-spreadsheet'], ['college-application-tracker', 6.99, 'college-application-tracker'], ['scholarship-tracker', 6.99, 'scholarship-tracker-spreadsheet'],
  ['job-application-tracker', 6.99, 'job-application-tracker'], ['recipe-spreadsheet-meal-planner', 7.99, 'recipe-spreadsheet-meal-planner'], ['wedding-planner-spreadsheet', 9.99, 'wedding-planner-spreadsheet'],
  ['blood-pressure-log', 5.99, 'blood-pressure-log'], ['symptom-medication-tracker', 7.99, 'symptom-medication-tracker'], ['migraine-tracker', 9.99, 'migraine-tracker-printable'],
  ['chronic-illness-tracker', 9.0, 'chronic-illness-tracker'], ['pcos-tracker', 3.99, 'pcos-tracker-printable'], ['healthy-habits-planner', 9.0, 'healthy-habits-planner'],
  ['adhd-planner', 12.0, 'adhd-planner-printable'], ['pet-health-record', 3.99, 'pet-health-record'],
]
const bySlug = Object.fromEntries(data.products.map(p => [p.slug, p]))

export default function DigitalStore() {
  return (
    <>
      <PageHero eyebrow="Instant downloads on Gumroad" title="Digital store" intro="The same spreadsheet templates and printable planners, also sold on Gumroad. Pay once, download right away, and open them in Google Sheets, Excel or any PDF viewer.">
        <nav className="lux-chips lux-chips-dark" aria-label="Sections"><a href="#bundles">Bundles</a><a href="#all">All downloads</a><Link href="/etsy/">Buy on Etsy instead</Link></nav>
      </PageHero>
      <div className="brand-frame lux-body">
        <section className="lux-section" id="bundles">
          <div className="lux-section-head"><p className="lux-eyebrow">Save with a set</p><h2>Bundles</h2></div>
          <div className="lux-grid">{bundles.map(b => {
            const img = bySlug[b.img]?.images[0]
            return (
              <article className="lux-card" key={b.slug}>
                <a className="lux-card-link" href={G + b.slug} rel="noopener" target="_blank">
                  <div className="lux-card-media">{img && <img src={img.src} alt={img.alt} loading="lazy" width="640" height="480" />}<span className="lux-badge">Bundle of 3</span></div>
                  <div className="lux-card-body"><h3>{b.name}</h3><p className="lux-card-meta">{b.about}</p><div className="lux-card-foot"><span className="lux-price">${b.price.toFixed(2)}</span><span className="lux-card-cta">Buy on Gumroad ↗</span></div></div>
                </a>
              </article>
            )
          })}</div>
        </section>
        <section className="lux-section" id="all">
          <div className="lux-section-head"><p className="lux-eyebrow">{items.length} downloads</p><h2>All digital downloads</h2></div>
          <div className="lux-grid">{items.map(([g, price, slug]) => {
            const p = bySlug[slug]
            if (!p) return null
            return (
              <article className="lux-card" key={g}>
                <div className="lux-card-link">
                  <div className="lux-card-media">{p.images[0] && <img src={p.images[0].src} alt={p.images[0].alt} loading="lazy" width="640" height="480" />}</div>
                  <div className="lux-card-body">
                    <h3>{p.name}</h3><p className="lux-card-meta">{p.count}</p>
                    <div className="lux-card-foot"><span className="lux-price">${price.toFixed(2)}</span><a className="lux-card-cta" href={G + g} rel="noopener" target="_blank">Buy on Gumroad ↗</a></div>
                    <Link className="lux-link" href={`/etsy/${slug}/`}>See every page →</Link>
                  </div>
                </div>
              </article>
            )
          })}</div>
        </section>
      </div>
    </>
  )
}
