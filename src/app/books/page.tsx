import PageHero from '@/components/PageHero'
import ProductCard from '@/components/ProductCard'
import data from '@/data/amazonBooks.json'
import { bookBadge } from '@/lib/catalog'

export const metadata = {
  title: 'Paperback Planners, Log Books & Journals | Ibrahim’s Top Picks',
  description: 'Large print health log books, 2027 budget and savings planners, homework planners, a Ramadan 2027 planner, a kids maze book and a daily positivity journal. Paperbacks sold on Amazon worldwide.',
  alternates: { canonical: '/books/' },
}

const ORDER = [
  { id: 'money', name: 'Money & savings', kinds: ['money'] },
  { id: 'health', name: 'Health log books', kinds: ['health'] },
  { id: 'school', name: 'School & kids', kinds: ['school', 'kids'] },
  { id: 'life', name: 'Faith & journaling', kinds: ['faith', 'journal'] },
]

export default function Catalog() {
  const items = data.books
  return (
    <>
      <PageHero eyebrow="Paperbacks on Amazon" title="Planners, log books & journals" intro={`${items.length} paperback books you can write in, made by Ibrahim’s Top Picks. See the cover and pages inside, then order on Amazon in your country.`}>
        <nav className="lux-chips lux-chips-dark" aria-label="Book categories">{ORDER.map(g => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}</nav>
      </PageHero>
      <div className="brand-frame lux-body">
        {ORDER.map(group => {
          const list = items.filter(b => group.kinds.includes(b.kind))
          if (!list.length) return null
          return (
            <section className="lux-section" key={group.id} id={group.id}>
              <div className="lux-section-head"><p className="lux-eyebrow">{list.length} {list.length === 1 ? 'book' : 'books'}</p><h2>{group.name}</h2></div>
              <div className="lux-grid">{list.map(b => (
                <ProductCard key={b.slug} href={`/books/${b.slug}/`} image={b.images[0]?.src} alt={b.images[0]?.alt} badge={bookBadge(b.kind)} title={b.title} meta={`${b.pages} pages · ${b.size} paperback`} price={b.price} cta="See inside" />
              ))}</div>
            </section>
          )
        })}
      </div>
    </>
  )
}
