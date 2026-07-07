import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { Clock, ArrowLeft, ArrowRight, ShoppingCart, ExternalLink, Star, Check, BadgeCheck } from 'lucide-react'
import { blogPosts, getPost } from '@/lib/blog'
import { products } from '@/lib/data'

export function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.t} | IBRAHIM’S SHOP`,
    description: post.desc,
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: { title: post.t, description: post.desc, type: 'article' },
  }
}

export default function BlogArticle({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) return notFound()

  // Editorial (non-product) posts: custom HTML body + Article/FAQ schema (GEO)
  if (post.body) {
    const related = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3)
    const site = 'https://ibrahims-shop-toppicks.pages.dev'
    const articleLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.t,
      description: post.desc,
      author: { '@type': 'Organization', name: post.author || "IBRAHIM'S SHOP" },
      publisher: { '@type': 'Organization', name: "IBRAHIM'S SHOP" },
      datePublished: post.date,
      dateModified: post.date,
      mainEntityOfPage: site + '/blog/' + post.slug,
    }
    const faqLd = post.faq && post.faq.length ? {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    } : null
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #fdf4ff 50%, #fff7ed 100%)' }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
        {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
        <section className="relative pt-32 pb-10 overflow-hidden">
          <div className="absolute inset-0 bg-dots opacity-20" />
          <div className="relative max-w-3xl mx-auto px-6">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-outfit text-slate-500 hover:text-slate-800 mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> All Articles
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-blue-500/15 text-blue-600 border-blue-500/25">{post.tag}</span>
              <span className="text-xs text-slate-500 font-outfit">{post.cat}</span>
              <span className="flex items-center gap-1 text-xs text-slate-500 font-outfit"><Clock className="w-3 h-3" />{post.min} read</span>
            </div>
            <div className="text-5xl mb-4">{post.emoji}</div>
            <h1 className="font-playfair text-4xl font-bold text-slate-900 leading-tight mb-4">{post.t}</h1>
            <div className="text-sm font-outfit text-slate-500">By {post.author} · Updated June 2026</div>
          </div>
        </section>
        <article className="max-w-3xl mx-auto px-6 pb-16 font-outfit text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.body }} />
        <section className="max-w-3xl mx-auto px-6 pb-24">
          <h3 className="font-playfair text-2xl font-bold text-slate-900 mb-5">Keep Reading</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map(r => (
              <Link key={r.slug} href={`/blog/${r.slug}`}
                className="glass rounded-2xl p-5 border border-slate-200/70 hover:-translate-y-1 transition-all group">
                <div className="text-2xl mb-2">{r.emoji}</div>
                <p className="font-playfair text-sm font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors mb-2">{r.t}</p>
                <span className="flex items-center gap-1 text-xs font-semibold text-blue-500">Read <ArrowRight className="w-3 h-3" /></span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    )
  }

  const product = products.find(p => p.productId === post.pid)
  if (!product) return notFound()

  const accent = product.accent || '#2563eb'
  const a = (s: string) => s.toLowerCase()
  const related = blogPosts.filter(p => p.slug !== post.slug).slice(0, 3)

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #fdf4ff 50%, #fff7ed 100%)' }}>
      {/* Hero */}
      <section className="relative pt-32 pb-10 overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-20" />
        <div className="relative max-w-3xl mx-auto px-6">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-outfit text-slate-500 hover:text-slate-800 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Articles
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full border" style={{ background: `${accent}15`, color: accent, borderColor: `${accent}30` }}>{post.tag}</span>
            <span className="text-xs text-slate-500 font-outfit">{post.cat}</span>
            <span className="flex items-center gap-1 text-xs text-slate-500 font-outfit"><Clock className="w-3 h-3" />{post.min} read</span>
          </div>
          <div className="text-5xl mb-4">{post.emoji}</div>
          <h1 className="font-playfair text-4xl font-bold text-slate-900 leading-tight mb-4">{post.t}</h1>
          <div className="flex items-center gap-2 text-sm font-outfit text-slate-600">
            <div className="flex items-center gap-0.5" style={{ color: '#f59e0b' }}>
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="font-semibold text-slate-800">{product.rating}</span>
            <span className="text-slate-400">·</span>
            <span>on AliExpress</span>
            <span className="text-slate-400">·</span>
            <span>{product.soldCount}</span>
          </div>
        </div>
      </section>

      {/* Body */}
      <article className="max-w-3xl mx-auto px-6 pb-16 font-outfit text-slate-700 leading-relaxed">
        <p className="text-lg text-slate-800 mb-8">{post.desc}</p>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">What is the {product.shortName}?</h2>
        <p className="mb-4">{product.description}</p>
        <p className="mb-4 italic" style={{ color: accent }}>{product.tagline}</p>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-4">Key Features</h2>
        <ul className="space-y-2 mb-6">
          {product.features?.map((f, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-4">Why Buyers Love It</h2>
        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {product.benefits?.map((b, i) => (
            <div key={i} className="glass rounded-xl p-4 border border-slate-200/70 flex items-start gap-2">
              <BadgeCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <span className="text-sm">{b}</span>
            </div>
          ))}
        </div>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">Who It&apos;s For</h2>
        <p className="mb-6">{product.targetAudience}</p>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-4">What Buyers Say</h2>
        <p className="mb-6">
          This product has a strong rating on its AliExpress listing. Rather than quote reviews here, we link you straight to the
          source so you can read genuine, verified buyer feedback — including photos and star ratings — and judge for yourself before buying.
        </p>

        <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">The Verdict</h2>
        <p className="mb-2">
          With a strong {product.rating}★ rating on its AliExpress listing, the {product.shortName} is one of the
          most popular picks in our {post.cat} lineup. {product.priceNote}.
        </p>
        <p className="mb-8 text-sm text-slate-500">
          Pricing on AliExpress changes with daily deals and coupons — tap below to see the current live price and grab any active discount.
        </p>

        {/* CTA */}
        <div className="rounded-3xl p-6 text-center border mb-6" style={{ background: `${accent}0d`, borderColor: `${accent}30` }}>
          <p className="font-playfair text-xl font-bold text-slate-900 mb-1">Ready to try the {product.shortName}?</p>
          <p className="text-sm text-slate-500 mb-5">See the current price &amp; buyer-protected checkout on AliExpress.</p>
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer sponsored"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-8 rounded-2xl text-white font-bold text-base"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}>
            <ShoppingCart className="w-5 h-5" /> Check Price &amp; Buy on AliExpress <ExternalLink className="w-4 h-4" />
          </a>
          <div className="mt-4">
            <Link href={`/products/${product.productId}`} className="text-sm font-semibold" style={{ color: accent }}>
              See full product page →
            </Link>
          </div>
          <p className="mt-4 text-[11px] text-slate-400">Affiliate disclosure: we may earn a commission from qualifying purchases. Your price stays exactly the same.</p>
        </div>
      </article>

      {/* Related */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <h3 className="font-playfair text-2xl font-bold text-slate-900 mb-5">Keep Reading</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {related.map(r => (
            <Link key={r.slug} href={`/blog/${r.slug}`}
              className="glass rounded-2xl p-5 border border-slate-200/70 hover:-translate-y-1 transition-all group">
              <div className="text-2xl mb-2">{r.emoji}</div>
              <p className="font-playfair text-sm font-bold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors mb-2">{r.t}</p>
              <span className="flex items-center gap-1 text-xs font-semibold text-blue-500">Read <ArrowRight className="w-3 h-3" /></span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
