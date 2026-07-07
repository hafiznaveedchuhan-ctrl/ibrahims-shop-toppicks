import Link from 'next/link'
import { Clock, ArrowRight, BookOpen } from 'lucide-react'
import { blogPosts } from '@/lib/blog'
import StudioPromo from '@/components/StudioPromo'

const tagColors: Record<string, string> = {
  'Most Popular':'bg-emerald-500/15 text-emerald-600 border-emerald-500/25',
  "Editor's Pick":'bg-violet-500/15 text-violet-600 border-violet-500/25',
  'Trending':'bg-amber-500/15 text-amber-600 border-amber-500/25',
  'Deep Dive':'bg-blue-500/15 text-blue-600 border-blue-500/25',
  'New':'bg-rose-500/15 text-rose-600 border-rose-500/25',
  "Father's Day":'bg-orange-500/15 text-orange-600 border-orange-500/25',
  "4th of July":'bg-red-500/15 text-red-600 border-red-500/25',
}

export const metadata = {
  title: 'Blog — Honest AliExpress Product Reviews 2026 | IBRAHIM’S SHOP',
  description: 'In-depth, honest reviews of hand-picked AliExpress products: LED face mask, massage gun, EMS roller, gothic eyeshadow & more. Read before you buy.',
}

export default function BlogPage() {
  return (
    <div className="min-h-screen" style={{background: "linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fff7ed 100%)"}}>
      <section className="relative pt-32 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-blue-500/6 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-8">
          <span className="badge-pill glass border border-blue-500/20 text-blue-500 mb-4"><BookOpen className="w-3.5 h-3.5 inline mr-1"/>Our Blog</span>
          <h1 className="font-playfair text-5xl font-bold text-slate-900 mt-4 mb-4">
            Products. <span className="shimmer-blue">Honest Reviews.</span>
          </h1>
          <div className="divider divider-blue mx-auto mb-4" />
          <p className="font-outfit text-slate-600 text-lg">
            Real reviews. No fluff. Every product tested and verified — for buyers in USA, UK, Germany, Brazil, Korea &amp; worldwide.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`}
              className="glass border border-slate-200/80 rounded-2xl p-6 hover:border-blue-500/50 transition-all hover:-translate-y-1 group block">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${tagColors[a.tag] || 'bg-slate-500/15 text-slate-500 border-slate-500/25'}`}>
                  {a.tag}
                </span>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <Clock className="w-3 h-3" />
                  {a.min} read
                </div>
              </div>
              <div className="text-2xl mb-2">{a.emoji}</div>
              <h2 className="font-playfair text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-500 transition-colors leading-snug">
                {a.t}
              </h2>
              <p className="font-outfit text-slate-600 text-sm leading-relaxed mb-4">{a.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-outfit">{a.cat}</span>
                <span className="flex items-center gap-1 text-blue-500 text-xs font-semibold group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <StudioPromo />
    </div>
  )
}
