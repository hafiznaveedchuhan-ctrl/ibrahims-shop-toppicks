import Link from 'next/link'
import { Star, ShieldCheck, ExternalLink, Globe, BadgeCheck } from 'lucide-react'
import { products } from '@/lib/data'

export const metadata = {
  title: 'Reviews & Ratings — Verified on AliExpress | IBRAHIM’S SHOP',
  description: 'Every product we feature links to its AliExpress listing where you can read thousands of genuine verified buyer reviews and live star ratings before you buy.',
}

export default function ReviewsPage() {
  return (
    <div className="min-h-screen" style={{background: "linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fff7ed 100%)"}}>
      <section className="relative pt-32 pb-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-amber-500/8 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-8">
          <span className="badge-pill glass border border-amber-500/20 text-amber-500 mb-4">⭐ Reviews & Ratings</span>
          <h1 className="font-playfair text-5xl font-bold text-slate-900 mb-4">
            Read <span className="shimmer-gold">Real Reviews</span> Before You Buy
          </h1>
          <div className="divider divider-amber mx-auto mb-6" />
          <p className="font-outfit text-slate-600 text-lg">
            We don’t post our own testimonials. Instead, every product links straight to its AliExpress listing, where you can read
            thousands of genuine, verified buyer reviews and see the live, up-to-date star rating yourself.
          </p>
        </div>
      </section>

      {/* Trust factors */}
      <section className="max-w-5xl mx-auto px-8 pb-4">
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {icon: BadgeCheck, t:'Verified Buyer Reviews', d:'Reviews on AliExpress come from people who actually purchased the item — including photos and ratings.'},
            {icon: ShieldCheck, t:'Buyer Protection', d:'AliExpress refunds you if an item doesn’t arrive or doesn’t match its description.'},
            {icon: Globe, t:'Worldwide Shipping', d:'Tracked delivery to USA, UK, Germany, Brazil, Korea, Canada and 200+ countries.'},
          ].map(({icon:Icon,t,d},i)=>(
            <div key={i} className="glass rounded-2xl p-6 border border-slate-200 text-center">
              <Icon className="w-9 h-9 mx-auto mb-3 text-amber-500" />
              <h3 className="font-playfair text-lg font-bold text-slate-800 mb-1">{t}</h3>
              <p className="font-outfit text-sm text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product list → AliExpress reviews */}
      <section className="max-w-5xl mx-auto px-8 py-14">
        <h2 className="font-playfair text-2xl font-bold text-slate-900 text-center mb-8">Check Live Ratings & Reviews on AliExpress</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map(p => (
            <div key={p.id} className="glass rounded-2xl p-5 border border-slate-200 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{p.emoji}</span>
                <h3 className="font-playfair text-base font-bold text-slate-800 leading-snug">{p.shortName}</h3>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_,i)=>(
                  <Star key={i} className="w-3.5 h-3.5" fill={i<Math.floor(p.rating)?'#f59e0b':'none'} style={{color:'#f59e0b'}}/>
                ))}
                <span className="text-xs text-slate-500 ml-1">{p.rating} on AliExpress</span>
              </div>
              <Link href={`/products/${p.productId}`} className="text-sm font-semibold mb-2" style={{color:p.accent}}>View product →</Link>
              <a href={p.affiliateLink} target="_blank" rel="noopener noreferrer sponsored"
                className="mt-auto inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-sm font-semibold"
                style={{background:`linear-gradient(135deg,${p.accent},${p.accent}cc)`}}>
                Read reviews on AliExpress <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-slate-400 mt-8 max-w-2xl mx-auto">
          Star ratings shown are indicative of each product’s AliExpress listing at the time of curation and may change.
          Please check the live rating and reviews on AliExpress before purchasing.
        </p>
      </section>
    </div>
  )
}
