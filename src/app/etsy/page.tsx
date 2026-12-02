import Link from 'next/link'
import data from '@/data/etsyProducts.json'

export const metadata = {
  title: 'Templates | Ibrahim’s Top Picks',
  description: 'Find spreadsheets, planners and printables by the task you want to do.',
  alternates: { canonical: '/etsy/' },
}

export default function Catalog() {
  const items = data.products
  const groups = data.groups
  return (
    <section className="brand-frame brand-section brand-page">
      <h1>Templates</h1>
      <p className="brand-intro">Find spreadsheets, planners and printables by the task you want to do.</p>
      {groups.length > 1 && <nav className="brand-index" aria-label="Browse categories">
        {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.name}</a>)}
      </nav>}
      {groups.map(group => (
        <section className="catalog-group" key={group.id} id={group.id}>
          <h2>{group.name}</h2>
          <div className="catalog-grid">
            {items.filter(item => item.group === group.id).map(item => (
              <article className="catalog-card" key={item.slug}>
                <Link href={`/etsy/${item.slug}/`}>
                  {item.images[0] && <img src={item.images[0].src} alt={item.images[0].alt} width="640" height="480" loading="lazy" />}
                  <div className="catalog-copy">
                    <h3>{item.name}</h3>
                    <p>{item.format || item.worksWith}</p>
                    <span className="brand-inline">View template details</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}
