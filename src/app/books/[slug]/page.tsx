import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'
import data from '@/data/amazonBooks.json'
import { bookBadge, crumbLd, productLd, storeLinks } from '@/lib/catalog'
import { SITE } from '@/lib/seo'

const items = data.books

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) return {}
  return {
    title: `${item.title} | ${item.pages}-Page Paperback | Ibrahim’s Top Picks`,
    description: `${item.summary} $${item.price.toFixed(2)} paperback on Amazon.`.slice(0, 300),
    alternates: { canonical: `/books/${item.slug}/` },
    openGraph: { title: `${item.title}: ${item.subtitle}`.slice(0, 120), description: item.summary, images: item.images.slice(0, 1).map(image => image.src) },
  }
}

export default function Detail({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) notFound()
  const path = `/books/${item.slug}/`
  const related = items.filter(entry => item.related.includes(entry.slug))
  return (
    <ProductDetail
      crumbs={[{ name: 'Home', href: '/' }, { name: 'Books', href: '/books/' }, { name: item.title }]}
      eyebrow={`${bookBadge(item.kind)} · Paperback`}
      title={item.title}
      subtitle={item.subtitle}
      summary={item.summary}
      price={item.price}
      priceNote="List price on Amazon.com. Other Amazon stores show the price in local currency."
      buyUrl={item.url}
      buyLabel="Buy on Amazon"
      trust={['Printed and shipped by Amazon', 'Sold in Amazon stores worldwide', `${item.pages} pages, ${item.size}`]}
      facts={[['Pages', String(item.pages)], ['Size', item.size], ['Print', item.print], ['Covers', item.covers], ['ASIN', item.asin], ['Publisher', "Ibrahim's Top Picks"]]}
      bestFor={item.bestFor}
      inside={item.inside}
      note={item.note}
      images={item.images}
      faqs={item.faqs}
      stores={storeLinks(item.asin)}
      related={related.map(r => ({ href: `/books/${r.slug}/`, image: r.images[0]?.src, alt: r.images[0]?.alt, title: r.title, price: r.price, badge: bookBadge(r.kind) }))}
      relatedTitle="You may also like"
      relatedCta="See inside"
      allHref="/books/"
      allLabel="All books"
      jsonLd={[
        productLd({ name: `${item.title}: ${item.subtitle}`, description: item.summary, image: item.images[0]?.src, url: SITE + path, price: item.price, sku: item.asin, category: 'Books' }),
        crumbLd([{ name: 'Home', path: '/' }, { name: 'Books', path: '/books/' }, { name: item.title, path }]),
      ]}
    />
  )
}
