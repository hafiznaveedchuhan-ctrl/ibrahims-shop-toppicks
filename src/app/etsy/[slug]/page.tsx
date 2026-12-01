import Link from 'next/link'
import { notFound } from 'next/navigation'
import data from '@/data/etsyProducts.json'

const items = data.products

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) return {}
  return {
    title: `${item.name} | Ibrahim’s Top Picks`,
    description: item.summary,
    alternates: { canonical: `/etsy/${item.slug}/` },
    openGraph: { title: item.name, description: item.summary, images: item.images.slice(0, 1).map(image => image.src) },
  }
}

export default function Detail({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) notFound()
  const [cover, ...previews] = item.images
  const related = items.filter(entry => item.related.includes(entry.slug))
  return (
    <article className="brand-frame brand-section brand-page">
      <Link className="brand-inline" href="/etsy/">All templates</Link>
      <div className="catalog-detail">
        {cover && <img className="catalog-cover" src={cover.src} alt={cover.alt} width="640" height="640" fetchPriority="high" />}
        <div className="catalog-detail-copy">
          <h1>{item.name}</h1>
          <p className="brand-intro">{item.summary}</p>
          <dl><dt>File format</dt><dd>{item.format}</dd><dt>Works with</dt><dd>{item.worksWith}</dd><dt>Included</dt><dd>{item.count}</dd></dl>
          <a className="brand-button" href={item.url}>View on Etsy</a>
        </div>
      </div>
      <div className="catalog-detail-body">
        <section>
          <h2>What’s included</h2>
          <ul>{item.inside.map(line => <li key={line}>{line}</li>)}</ul>
          {item.health && <p className="catalog-note">For personal organization. Consult a qualified professional for medical guidance.</p>}
        </section>
        {previews.length > 0 && <section>
          <h2>Preview inside</h2>
          <div className="catalog-grid">
            {previews.map(image => <a key={image.src} href={image.src} aria-label={`Open image: ${image.alt}`}><img src={image.src} alt={image.alt} loading="lazy" width="640" height="480" /></a>)}
          </div>
        </section>}
        {item.faqs?.length > 0 && <section>
          <h2>Frequently asked questions</h2>
          {item.faqs.map(faq => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}
        </section>}
        {related.length > 0 && <section>
          <h2>Related templates</h2>
          <ul>{related.map(entry => <li key={entry.slug}><Link className="brand-inline" href={`/etsy/${entry.slug}/`}>{entry.name}</Link></li>)}</ul>
        </section>}
      </div>
    </article>
  )
}
