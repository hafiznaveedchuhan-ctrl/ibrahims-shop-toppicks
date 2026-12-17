import PageHero from '@/components/PageHero'
import ProductCard from '@/components/ProductCard'
import data from '@/data/etsyProducts.json'
import { etsyBadge } from '@/lib/catalog'

export const metadata = {
  title: 'Spreadsheet Templates & Printable Planners | Ibrahim’s Top Picks',
  description: 'Google Sheets and Excel spreadsheet templates, printable planners and health trackers: budget, debt payoff, rental property, CRM, inventory, job search, wedding, recipe, blood pressure, migraine and more. Instant download on Etsy.',
  alternates: { canonical: '/etsy/' },
}

export default function Catalog() {
  const items = data.products
  const groups = data.groups.filter(g => items.some(i => i.group === g.id))
  return (
    <>
      <PageHero eyebrow="Instant downloads on Etsy" title="Spreadsheets, printables & planners" intro={`${items.length} digital templates for money, business, school, health and home. Pick a task, see every page, then download on Etsy.`}>
        <nav className="lux-chips lux-chips-dark" aria-label="Template categories">{groups.map(g => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}</nav>
      </PageHero>
      <div className="brand-frame lux-body">
        {groups.map(group => {
          const list = items.filter(item => item.group === group.id)
          return (
            <section className="lux-section" key={group.id} id={group.id}>
              <div className="lux-section-head"><p className="lux-eyebrow">{list.length} {list.length === 1 ? 'template' : 'templates'}</p><h2>{group.name}</h2></div>
              <div className="lux-grid">{list.map(item => (
                <ProductCard key={item.slug} href={`/etsy/${item.slug}/`} image={item.images[0]?.src} alt={item.images[0]?.alt} badge={etsyBadge(item.kind)} title={item.name} meta={item.count} price={item.price} cta="View details" />
              ))}</div>
            </section>
          )
        })}
      </div>
    </>
  )
}
