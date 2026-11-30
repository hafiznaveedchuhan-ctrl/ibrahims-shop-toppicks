import Link from 'next/link'
import { notFound } from 'next/navigation'
import data from '@/data/amazonBooks.json'

// One page per Amazon paperback, built at export time. Facts come from our KDP listing copy, so the page count,
// price and Amazon link are the real ones. No ratings are shown or marked up (we only state what is true).
type B = (typeof data.books)[number]
const BASE = 'https://ibrahimtoppicks.com'
const money = (n: number) => `$${n.toFixed(2)}`
const get = (slug: string): B | undefined => data.books.find((b) => b.slug === slug)

export function generateStaticParams() {
  return data.books.map((b) => ({ slug: b.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const b = get(params.slug)
  if (!b) return {}
  const desc = `${b.summary.slice(0, 150)}${b.summary.length > 150 ? '…' : ''}`
  return {
    metadataBase: new URL(BASE),
    title: `${b.title} – ${b.pages}-Page Paperback on Amazon | Ibrahim’s Top Picks`,
    description: desc,
    alternates: { canonical: `/books/${b.slug}/` },
    openGraph: { title: b.title, description: desc, url: `/books/${b.slug}/`, type: 'website', images: [{ url: b.images[0].src }] },
    twitter: { card: 'summary_large_image', title: b.title, description: desc, images: [b.images[0].src] },
  }
}

export default function Page({ params }: { params: { slug: string } }) {
  const b = get(params.slug)
  if (!b) notFound()
  const ld = [
    {
      '@context': 'https://schema.org', '@type': ['Book', 'Product'], name: `${b.title}: ${b.subtitle}`, description: b.summary,
      image: b.images.map((i) => `${BASE}${i.src}`), sku: b.asin, bookFormat: 'https://schema.org/Paperback',
      numberOfPages: b.pages, inLanguage: 'en',
      author: { '@type': 'Organization', name: data.author.name, url: data.author.amazon },
      brand: { '@type': 'Brand', name: data.author.name },
      audience: { '@type': 'Audience', audienceType: b.bestFor },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Size', value: b.size },
        { '@type': 'PropertyValue', name: 'Print', value: b.print },
        { '@type': 'PropertyValue', name: 'Covers', value: b.covers },
      ],
      offers: { '@type': 'Offer', url: b.url, price: b.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: 'Amazon.com' } },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: b.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Books', item: `${BASE}/books/` },
        { '@type': 'ListItem', position: 2, name: b.title, item: `${BASE}/books/${b.slug}/` },
      ],
    },
  ]
  const related = b.related.map(get).filter(Boolean) as B[]
  const [cover, ...gallery] = b.images

  return (
    <main className="mx-auto max-w-5xl px-4 pt-40 pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="mb-4 text-sm text-gray-500"><Link href="/books/" className="hover:underline">Books</Link> / {b.title}</nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover.src} alt={cover.alt} loading="eager" width={695} height={900} className="w-full rounded-xl border border-gray-200 bg-gray-50" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{b.title}</h1>
          <p className="mt-2 text-gray-600">{b.subtitle}</p>
          <p className="mt-2 text-sm text-gray-500">by {data.author.name} · {b.pages} pages · {b.size} paperback</p>
          <p className="mt-4 text-gray-700">{b.summary}</p>
          <p className="mt-5 text-lg"><span className="font-bold text-gray-900">{money(b.price)}</span> <span className="text-sm text-gray-500">on Amazon.com</span></p>
          <a href={b.url} target="_blank" rel="noopener"
            className="mt-4 inline-block w-full rounded-full bg-[#FF9900] px-6 py-3 text-center font-semibold text-gray-900 hover:bg-[#e68a00]">
            Buy on Amazon
          </a>
          <p className="mt-2 text-xs text-gray-500">Printed and shipped by Amazon. Price may change on Amazon.</p>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Quick facts</h2>
            <table className="w-full text-left text-sm text-gray-700">
              <tbody className="divide-y divide-gray-200">
                {[['Book', b.title], ['Best for', b.bestFor], ['Covers', b.covers], ['Pages', `${b.pages}`], ['Size', b.size],
                  ['Print', b.print], ['Price', `${money(b.price)} on Amazon.com`], ['ASIN', b.asin]].map(([k, v]) => (
                  <tr key={k}><th className="w-28 py-2 pr-3 align-top font-semibold text-gray-900">{k}</th><td className="py-2">{v}</td></tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">What’s inside</h2>
            <ul className="list-disc space-y-1 pl-5 text-gray-700">{b.inside.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">A look inside</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {gallery.map((im) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={im.src} src={im.src} alt={im.alt} loading="lazy" className="w-full rounded-xl border border-gray-200" />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Questions</h2>
        <div className="divide-y divide-gray-200 rounded-xl border border-gray-200">
          {b.faqs.map((f) => (
            <div key={f.q} className="p-4">
              <h3 className="font-semibold text-gray-900">{f.q}</h3>
              <p className="mt-1 text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-xl bg-gray-50 p-5 text-sm text-gray-700">
        <h2 className="mb-1 font-semibold text-gray-900">How it’s made</h2>
        <p>Designed by our small family publisher with the help of AI tools for drafting layouts and wording. Every page is
          reviewed and checked by us before the book is published.</p>
        <p className="mt-2">{b.note}</p>
      </section>

      {related.length ? (
        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">More books</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/books/${r.slug}/`} className="overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.images[0].src} alt={r.images[0].alt} loading="lazy" width={695} height={900} className="aspect-[695/900] w-full bg-gray-50 object-contain" />
                <p className="p-3 text-sm font-semibold text-gray-900">{r.title}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}
