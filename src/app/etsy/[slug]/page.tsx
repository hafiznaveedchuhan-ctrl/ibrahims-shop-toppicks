import { notFound } from 'next/navigation'
import ProductDetail from '@/components/ProductDetail'
import data from '@/data/etsyProducts.json'
import { crumbLd, etsyBadge, productLd } from '@/lib/catalog'
import { SITE } from '@/lib/seo'

const items = data.products
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function generateStaticParams() {
  return items.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) return {}
  return {
    title: `${item.name} | ${etsyBadge(item.kind)} | Ibrahim’s Top Picks`,
    description: item.summary.slice(0, 300),
    keywords: item.tags,
    alternates: { canonical: `/etsy/${item.slug}/` },
    openGraph: { title: item.title.slice(0, 120), description: item.summary, images: item.images.slice(0, 1).map(image => image.src) },
  }
}

export default function Detail({ params }: { params: { slug: string } }) {
  const item = items.find(entry => entry.slug === params.slug)
  if (!item) notFound()
  const path = `/etsy/${item.slug}/`
  const related = items.filter(entry => item.related.includes(entry.slug))
  const note = item.health ? 'For personal organization. It is not medical advice; please follow your doctor or a qualified professional.' : undefined
  return (
    <ProductDetail
      crumbs={[{ name: 'Home', href: '/' }, { name: 'Templates', href: '/etsy/' }, { name: item.name }]}
      eyebrow={`${etsyBadge(item.kind)} · Instant download`}
      title={item.name}
      subtitle={item.title}
      summary={item.summary}
      price={item.price}
      priceNote="Regular price on Etsy. When the shop runs a sale, Etsy shows the lower price at checkout."
      buyUrl={item.url}
      buyLabel="Buy on Etsy"
      trust={['Secure checkout on Etsy', 'Instant digital download', 'Nothing is shipped']}
      facts={[['Format', cap(item.format)], ['Works with', cap(item.worksWith)], ['Included', item.count]]}
      bestFor={cap(item.bestFor)}
      inside={item.inside}
      note={[note, item.howMade].filter(Boolean).join(' ')}
      images={item.images}
      faqs={item.faqs}
      related={related.map(r => ({ href: `/etsy/${r.slug}/`, image: r.images[0]?.src, alt: r.images[0]?.alt, title: r.name, price: r.price, badge: etsyBadge(r.kind) }))}
      relatedTitle="Related templates"
      relatedCta="View details"
      allHref="/etsy/"
      allLabel="All templates"
      jsonLd={[
        productLd({ name: item.name, description: item.summary, image: item.images[0]?.src, url: SITE + path, price: item.price, sku: String(item.id), category: 'Digital templates' }),
        crumbLd([{ name: 'Home', path: '/' }, { name: 'Templates', path: '/etsy/' }, { name: item.name, path }]),
      ]}
    />
  )
}
