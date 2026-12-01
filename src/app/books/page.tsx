import Link from 'next/link'
import data from '@/data/amazonBooks.json'

export const metadata = {
  title: 'Books | Ibrahim’s Top Picks',
  description: 'Browse paperback planners and logbooks. See the cover and sample interior before you choose.',
  alternates: { canonical: '/books/' },
}

export default function Catalog() {
  const items = data.books
  const groups = [{ id: 'print', name: 'Paperback planners and logbooks' }]
  return (
    <section className="brand-frame brand-section brand-page">
      <h1>Books</h1>
      <p className="brand-intro">Browse paperback planners and logbooks. See the cover and sample interior before you choose.</p>
      {groups.length > 1 && <nav className="brand-index" aria-label="Browse categories">
        {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.name}</a>)}
      </nav>}
      {groups.map(group => (
        <section className="catalog-group" key={group.id} id={group.id}>
          <h2>{group.name}</h2>
          <div className="catalog-grid">
            {items.map(item => (
              <article className="catalog-card" key={item.slug}>
                <Link href={`/books/${item.slug}/`}>
                  {item.images[0] && <img src={item.images[0].src} alt={item.images[0].alt} width="640" height="480" loading="lazy" />}
                  <div className="catalog-copy">
                    <h3>{item.title}</h3>
                    <p>{`${item.pages} pages · ${item.size}`}</p>
                    <span className="brand-inline">View book details</span>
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
