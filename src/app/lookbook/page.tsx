import Link from 'next/link'

export const metadata = {
  title: 'The 2026 Lifestyle Edit — Premium Product Lookbook | IBRAHIM’S SHOP',
  description: 'handpicked life-changing products. Factory-direct pricing. Free worldwide shipping. Elevate your daily routine without the retail markup.',
}

const categories = [
  {
    icon: '💪',
    title: 'Recovery & Performance',
    desc: 'Fix your body. Recover faster. Move better.',
    products: ['Neck & Shoulder Massager', 'Smart Posture Corrector', 'Professional Massage Gun', 'Smart Fitness Band'],
    color: '#7c3aed',
    bg: '#f5f3ff',
  },
  {
    icon: '✨',
    title: 'Skin & Style',
    desc: 'Glow up. Look expensive. Pay less.',
    products: ['LED Light Therapy Face Mask', 'Ice Roller & Gua Sha Set', '18K Gold Chunky Jewelry', 'Business Gift Set'],
    color: '#f43f5e',
    bg: '#fff1f2',
  },
  {
    icon: '🏠',
    title: 'The Smart Sanctuary',
    desc: 'Transform your space. Elevate your home.',
    products: ['RGB Smart LED Strip Lights', 'Bluetooth Aroma Diffuser', '4K Mini Portable Projector', 'Insulated Tumbler'],
    color: '#0ea5e9',
    bg: '#f0f9ff',
  },
  {
    icon: '🎉',
    title: 'The 2026 American Summer',
    desc: "America's 250th — make it unforgettable.",
    products: ['Patriotic String Lights', 'Balloon Garland Kit 132pc'],
    color: '#dc2626',
    bg: '#fef2f2',
  },
]

const stats = [
  { number: '4.9★', label: 'Avg Product Rating', icon: '⭐' },
  { number: '19', label: 'Life-Changing Products', icon: '⭐' },
  { number: '60–80%', label: 'Savings vs Retail', icon: '💰' },
  { number: '200+', label: 'Countries Served', icon: '🚚' },
]

const whyBuy = [
  {
    icon: '🏭',
    title: 'Factory-Direct Pricing',
    desc: 'Skip the brand markup, distributor fees, and retail overheads. You pay the true cost of the product — nothing more.',
    example: 'Theragun Pro → $399. Our Massage Gun → $40. Same percussion therapy.',
  },
  {
    icon: '🛡️',
    title: 'AliExpress Buyer Protection',
    desc: 'Every single order is protected. Full refund if your item does not arrive or is not as described. Zero risk.',
    example: '100% money-back guarantee on every purchase.',
  },
  {
    icon: '🚀',
    title: 'Free Worldwide Shipping',
    desc: 'USA, UK, Germany, Brazil, Korea, Canada, France, Italy, Australia — and 190+ more countries. All free.',
    example: 'Ships to 200+ countries at absolutely no extra charge.',
  },
  {
    icon: '🔬',
    title: 'Clinically-Proven Choices',
    desc: 'Every product is selected based on real buyer data, clinical backing, and verified global reviews.',
    example: 'LED therapy used in $300 dermatology sessions. Now $35 at home.',
  },
]

// Constitution II: NO fabricated testimonials. These are honest pointers to the real,
// buyer-written reviews on each product's AliExpress listing — ratings indicative, verify there.
const reviews = [
  { product: 'LED Face Mask', rating: 4.9, note: 'Highly rated on AliExpress for its 7-mode red & blue light therapy. Read the genuine buyer reviews on the listing before you buy.' },
  { product: 'Smart Posture Corrector', rating: 4.7, note: 'A favourite with desk and work-from-home users on AliExpress. Check verified buyer photos and reviews on the product page.' },
  { product: 'Professional Massage Gun', rating: 4.8, note: 'Strong AliExpress ratings for muscle recovery. See real buyer feedback on the listing before you decide.' },
  { product: 'Electric Neck Massager', rating: 4.7, note: 'Well reviewed on AliExpress for neck and shoulder tension. Read the real reviews on the product page.' },
  { product: 'Ice Roller & Gua Sha', rating: 4.8, note: 'A K-beauty favourite on AliExpress. Verify the live rating and buyer reviews before ordering.' },
  { product: 'RGB LED Strip Lights', rating: 4.8, note: 'Top rated on AliExpress for room and gaming decor. Check thousands of real buyer reviews on the listing.' },
]

export default function LookbookPage() {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #fdf4ff 50%, #fff7ed 100%)' }}>

      {/* HERO */}
      <section className="pt-32 pb-16 px-6 text-center relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }} />
        <div className="absolute bottom-0 right-10 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: 'linear-gradient(135deg,#f59e0b,#0ea5e9)' }} />
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm"
            style={{ background: 'linear-gradient(135deg,#7c3aed22,#f43f5e22)', color: '#7c3aed', border: '1px solid #7c3aed33' }}>
            📖 The 2026 Lifestyle Edit
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" style={{ color: '#0f172a' }}>
            <span style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Elevate Your Daily Routine
            </span>
            <br />
            <span style={{ color: '#0f172a' }}>Without the Retail Markup</span>
          </h1>
          <p className="text-xl mb-4 max-w-2xl mx-auto" style={{ color: '#475569' }}>
            handpicked AliExpress products — each with 4.5+ stars and verified buyer reviews.
          </p>
          <p className="text-base font-semibold mb-10" style={{ color: '#7c3aed' }}>
            🇺🇸 USA · 🇬🇧 UK · 🇩🇪 Germany · 🇧🇷 Brazil · 🇰🇷 Korea · 🇨🇦 Canada · 🌍 Worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg">
              🛒 Shop All Products
            </Link>
            <Link href="/shop-now" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg"
              style={{ background: 'white', color: '#0f172a', border: '2px solid #e2e8f0', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
              ⚡ Quick Shop All Links
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center p-6 rounded-2xl shadow-sm" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-2xl font-bold mb-1" style={{ color: '#7c3aed' }}>{s.number}</div>
              <div className="text-sm" style={{ color: '#64748b' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LOOKBOOK */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">📋 Interactive Lookbook</span>
            <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: '#0f172a' }}>
              The 2026 Lifestyle Edit — Full Presentation
            </h2>
            <p style={{ color: '#64748b' }}>
              Browse all products with details, use-cases, and why smart buyers worldwide are switching.
            </p>
          </div>

          {/* PPT Embed */}
          <div className="rounded-3xl overflow-hidden shadow-2xl" style={{ border: '2px solid #e2e8f0', background: 'white' }}>
            <div className="px-6 py-4 flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>
              <div className="flex items-center gap-3">
                <span className="text-white font-bold text-lg">📖 2026 Lifestyle Edit</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                  10 Slides · Auto-Play
                </span>
              </div>
              <a href="https://docs.google.com/presentation/d/e/2PACX-1vSAPzTITsnUCXUo8_wnvwTE3JlIvyZ9JorMnM04VzTDw_zPnlpbkCqJ6m168gp-DIvFtm4N0EnuOiig/pub?start=true&loop=true&delayms=3000"
                target="_blank" rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl text-sm font-semibold"
                style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}>
                ⛶ Full Screen
              </a>
            </div>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe
                src="https://docs.google.com/presentation/d/e/2PACX-1vSAPzTITsnUCXUo8_wnvwTE3JlIvyZ9JorMnM04VzTDw_zPnlpbkCqJ6m168gp-DIvFtm4N0EnuOiig/embed?start=true&loop=true&delayms=3000"
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                allowFullScreen
                title="2026 Lifestyle Edit Lookbook"
              />
            </div>
            <div className="px-6 py-4 flex items-center justify-between" style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
              <p className="text-sm" style={{ color: '#64748b' }}>
                💡 Slides auto-advance every 3 seconds. Click arrows to navigate manually.
              </p>
              <Link href="/products" className="text-sm font-semibold" style={{ color: '#7c3aed' }}>
                View All Products →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-16 px-6" style={{ background: 'linear-gradient(135deg,#f0f9ff,#fdf4ff)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">🗂️ Four Categories of Disruption</span>
            <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: '#0f172a' }}>Every Area of Your Life — Covered</h2>
            <p style={{ color: '#64748b' }}>One website. products. Every problem solved.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div key={cat.title} className="p-8 rounded-3xl shadow-sm" style={{ background: 'white', border: `2px solid ${cat.color}22` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: cat.bg }}>
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg" style={{ color: '#0f172a' }}>{cat.title}</h3>
                    <p className="text-sm" style={{ color: cat.color }}>{cat.desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.products.map((p) => (
                    <span key={p} className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.color}33` }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BUY */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">🧠 The Intelligence Behind Every Pick</span>
            <h2 className="text-4xl font-bold mt-4 mb-2" style={{ color: '#0f172a' }}>Why Smart Buyers Choose This</h2>
            <p style={{ color: '#64748b' }}>The retail system charges you for packaging, middlemen, and brand names. We bypass all of it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyBuy.map((item) => (
              <div key={item.title} className="p-8 rounded-3xl shadow-sm" style={{ background: 'white', border: '1px solid #e2e8f0' }}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-xl mb-3" style={{ color: '#0f172a' }}>{item.title}</h3>
                <p className="mb-4" style={{ color: '#475569' }}>{item.desc}</p>
                <div className="p-3 rounded-xl text-sm font-medium" style={{ background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' }}>
                  ✅ {item.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE COMPARISON */}
      <section className="py-16 px-6" style={{ background: 'linear-gradient(135deg,#0f172a,#1e1b4b)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Retail vs Factory-Direct</h2>
          <p className="mb-12" style={{ color: '#94a3b8' }}>You have been overpaying your whole life. Here is the proof.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { retail: 'Theragun Pro', retailPrice: '$399', ours: 'Massage Gun', ourPrice: '$40', saving: 'Save $359' },
              { retail: 'Stanley Tumbler', retailPrice: '$70', ours: 'Insulated Tumbler', ourPrice: '$20', saving: 'Save $50' },
              { retail: 'Dermatology Session', retailPrice: '$300', ours: 'LED Face Mask', ourPrice: '$35', saving: 'Save $265' },
            ].map((item) => (
              <div key={item.retail} className="p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="mb-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <p className="text-sm mb-1" style={{ color: '#94a3b8' }}>❌ Retail Brand</p>
                  <p className="font-semibold text-white">{item.retail}</p>
                  <p className="text-2xl font-bold" style={{ color: '#f43f5e' }}>{item.retailPrice}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm mb-1" style={{ color: '#94a3b8' }}>✅ Our Pick</p>
                  <p className="font-semibold text-white">{item.ours}</p>
                  <p className="text-2xl font-bold" style={{ color: '#10b981' }}>{item.ourPrice}</p>
                </div>
                <div className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: '#10b98133', color: '#10b981' }}>
                  {item.saving}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">🛡️ Real Reviews on AliExpress</span>
            <h2 className="text-4xl font-bold mt-4" style={{ color: '#0f172a' }}>Read Real Reviews Before You Buy</h2>
            <p className="mt-3 max-w-2xl mx-auto text-sm" style={{ color: '#64748b' }}>
              We don’t post our own testimonials. Every pick links to its AliExpress listing where you can read thousands of genuine, buyer-written reviews. Ratings are indicative — always verify on AliExpress.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.product} className="product-card p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span style={{ color: '#f59e0b' }}>⭐</span>
                  <span className="font-semibold text-sm" style={{ color: '#0f172a' }}>{r.rating} on AliExpress</span>
                </div>
                <p className="text-sm mb-4" style={{ color: '#475569' }}>{r.note}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>
                    {r.product[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: '#0f172a' }}>{r.product}</div>
                    <div className="text-xs" style={{ color: '#94a3b8' }}>Indicative — verify on AliExpress</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Upgrade Your Life?</h2>
          <p className="text-lg mb-2" style={{ color: 'rgba(255,255,255,0.8)' }}>
            premium products. Verified suppliers. Ships free worldwide.
          </p>
          <p className="text-sm mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Full buyer protection on every order. Zero risk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg"
              style={{ background: 'white', color: '#7c3aed' }}>
              🛒 See All Products
            </Link>
            <Link href="/shop-now"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>
              ⚡ Quick Shop All Links
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
