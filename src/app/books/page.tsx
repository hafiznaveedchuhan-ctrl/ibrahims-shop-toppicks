import Link from 'next/link'
import data from '@/data/amazonBooks.json'

// Amazon paperback books hub. Facts come from our KDP listings (etsy-mcp: kdp/listings.md), so titles, page counts
// and prices match Amazon. Every "Buy on Amazon" opens that exact book on amazon.com. No ratings are shown.
type B = (typeof data.books)[number]

const DESC =
  'Large print medication and blood pressure log books, undated homework planners for students and a dated 2027 budget planner by Ibrahim’s Top Picks. Simple 8.5 x 11 inch paperbacks sold on Amazon.'

export const metadata = {
  metadataBase: new URL('https://ibrahimtoppicks.com'),
  title: 'Log Books & Planners on Amazon | Ibrahim’s Top Picks',
  description: DESC,
  alternates: { canonical: '/books/' },
  openGraph: { title: 'Log Books & Planners on Amazon', description: DESC, url: '/books/', type: 'website',
    images: [{ url: data.books[0].images[0].src }] },
  twitter: { card: 'summary_large_image', title: 'Log Books & Planners on Amazon', description: DESC },
}

const money = (n: number) => `$${n.toFixed(2)}`

function Card({ b }: { b: B }) {
  const img = b.images[0]
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/books/${b.slug}/`} className="block bg-gray-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt={img.alt || b.title} loading="lazy" width={695} height={900} className="mx-auto aspect-[695/900] w-full object-contain" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          <Link href={`/books/${b.slug}/`} className="hover:underline">{b.title}</Link>
        </h3>
        <p className="text-sm text-gray-600">{b.subtitle}</p>
        <p className="text-sm text-gray-600">{b.pages} pages · {b.size} · paperback</p>
        <p className="text-sm font-semibold text-gray-900">{money(b.price)} on Amazon</p>
        <div className="mt-auto flex gap-2 pt-2">
          <a href={b.url} target="_blank" rel="noopener" className="flex-1 rounded-full bg-[#FF9900] px-4 py-2 text-center text-sm font-semibold text-gray-900 hover:bg-[#e68a00]">
            Buy on Amazon
          </a>
          <Link href={`/books/${b.slug}/`} className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50">
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Page() {
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: data.author.name,
    alternateName: ['Ibrahimtoppicks', 'Ibrahim’s Top Picks books'], url: 'https://ibrahimtoppicks.com/books/',
    description: data.author.bio,
    sameAs: [data.author.amazon, 'https://www.etsy.com/shop/Ibrahimtoppicks'],
  }
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Ibrahim’s Top Picks books on Amazon',
    itemListElement: data.books.map((b, i) => ({
      '@type': 'ListItem', position: i + 1, url: `https://ibrahimtoppicks.com/books/${b.slug}/`, name: b.title,
    })),
  }
  return (
    <main className="mx-auto max-w-6xl px-4 pt-40 pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Log Books &amp; Planners on Amazon</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          Simple paper books by our small family publisher: large print health log books for seniors and caregivers, undated
          homework planners for middle school, high school and college students, and a dated 2027 budget planner. All are 8.5 x 11 inch paperbacks, printed and shipped by Amazon.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.books.map((b) => <Card key={b.slug} b={b} />)}
      </div>

      <section className="mt-12 rounded-2xl bg-gray-50 p-6 text-sm text-gray-700">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">About the author</h2>
        <p>{data.author.bio}</p>
        <p className="mt-3">
          Made by our small family shop with the help of AI tools for drafting layouts and wording; every book is reviewed by
          us before it is published. Health log books are organising tools, not medical advice. The budget planner is not
          financial advice. The homework planners are organising tools; they do not treat ADHD or promise grades.
        </p>
        <a href={data.author.amazon} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-[#c2410c] hover:underline">
          Follow Ibrahim’s Top Picks on Amazon →
        </a>
      </section>
    </main>
  )
}
