'use client'
import { useState } from 'react'
import { ExternalLink, ShoppingCart, ChevronDown, ChevronUp, Star, Shield, Truck, Zap } from 'lucide-react'
import { products } from '@/lib/data'

const faqs: Record<number, { q: string; a: string }[]> = {
  1: [
    { q: "Does the LED Face Mask really work for acne?", a: "Yes! The blue 415nm light kills acne-causing bacteria deep in pores. Clinical studies show 77% reduction in acne lesions after 4 weeks of daily 10-minute sessions. Thousands of customers have seen visible results within 2 weeks." },
    { q: "How long until I see results from LED therapy?", a: "Most users notice brighter, clearer skin within 7 days. Anti-aging benefits like reduced fine lines and improved collagen typically become visible after 4-6 weeks of consistent use — 10 minutes daily is all it takes." },
    { q: "Is this LED mask safe for sensitive skin?", a: "Absolutely. Our LED mask uses clinically proven wavelengths with zero UV rays, making it completely safe for all skin types including sensitive skin. It carries CE, UKCA, and ISO certifications for peace of mind." },
  ],
  2: [
    { q: "Will the posture corrector help with my back pain?", a: "Yes — it's specifically designed for desk workers and WFH professionals. The smart vibration alert triggers when you slouch, retraining your muscles over 2-3 weeks. 89% of users report significant back pain relief within 14 days." },
    { q: "Can I wear it under my clothes to work?", a: "Absolutely! At just 85g and made from breathable mesh fabric, it's completely invisible under a shirt or blouse. No one in your office will know you're wearing it — only that your posture suddenly looks amazing." },
    { q: "How long should I wear it each day?", a: "Start with 30 minutes daily for the first week, then increase to 2 hours as your muscles adapt. Most users reach 4+ hours daily by week 3. The 30-hour battery means you only charge it every few days." },
  ],
  3: [
    { q: "Is this massage gun as powerful as a Theragun?", a: "Our massage gun delivers 2400-3200 RPM with 30 speed levels — matching Theragun Pro specs at a fraction of the price. It uses the same percussion therapy technology trusted by professional athletes and physios worldwide." },
    { q: "How quiet is the massage gun during use?", a: "Incredibly quiet at just 40dB — quieter than a normal conversation. You can use it while watching TV or at the gym without disturbing anyone. The brushless motor technology is what makes this possible at this price point." },
    { q: "What muscles can I target with the 6 attachments?", a: "The 6 professional heads cover every muscle group: ball head for large muscles, flat head for dense tissue, bullet head for trigger points, fork head for spine & Achilles, paddle head for back, and round head for general use." },
  ],
  4: [
    { q: "Is this Father's Day Gift Set worth the price?", a: "Absolutely — you get a premium quartz watch, genuine leather wallet, stainless steel keychain, AND signature cologne all in luxury gift box packaging for just $12-14. Comparable gift sets in retail stores cost $50-80. It's the best value Father's Day gift on the market." },
    { q: "How long does shipping take to USA, UK, Germany, Brazil, Korea & Worldwide?", a: "Express shipping takes 7-15 business days to UK/USA/Canada. Standard shipping is 15-25 days. The supplier is a verified AliExpress seller with a 25% reorder rate — meaning customers love it enough to buy again." },
    { q: "Can I get this in different colors?", a: "Yes! The Business Gift Set comes in Burgundy and Black. Both colors feature the same premium quartz watch, genuine leather wallet, stainless steel keychain and cologne set — just in different elegant colorways to suit different styles." },
  ],
  5: [
    { q: "How is this different from a regular neck pillow?", a: "This is a professional shiatsu massager — 8 rotating nodes with far-infrared heat therapy. It actively kneads your muscles like a trained therapist's hands, not just applies pressure. The heat penetrates 5cm deep into muscle tissue for real relief." },
    { q: "Can I use it on my lower back too?", a: "Yes! It works on neck, shoulders, upper back, lower back, waist, thighs, calves, and feet. It comes with a car adapter so you can even use it during your commute." },
    { q: "Is it safe to use every day?", a: "Absolutely. The auto-shutoff at 15 minutes ensures safe daily use. Most users use it every evening and report complete elimination of daily neck tension within 1-2 weeks." },
  ],
  6: [
    { q: "Do I need to put the ice roller in the freezer?", a: "Yes — freeze it overnight for best results. The stainless steel head retains cold temperature for 20-30 minutes per session, which is more than enough for your morning routine." },
    { q: "How long until I see results from the gua sha?", a: "Most users notice less puffiness and more defined features within the first week. Skin tone improvement and reduced fine lines become visible after 3-4 weeks of daily use." },
    { q: "Is this safe for all skin types?", a: "Yes — the ice roller and gua sha work for all skin types including sensitive and acne-prone skin. The cooling effect actually reduces inflammation, making it particularly beneficial for sensitive skin." },
  ],
  7: [
    { q: "Does the smart band work with iPhone and Android?", a: "Yes — fully compatible with both iOS and Android smartphones. Download the companion app, pair via Bluetooth, and all your health data syncs automatically." },
    { q: "How accurate is the heart rate monitoring?", a: "The optical heart rate sensor uses the same technology as medical-grade monitors, accurate to within 2-3 BPM during rest and light activity. For medical decisions, always consult a doctor." },
    { q: "Can I swim with it?", a: "Yes — it is fully waterproof. You can swim, shower, and exercise in rain without any concern. The waterproofing is rated for swimming depths." },
  ],
  8: [
    { q: "How difficult is installation?", a: "Extremely easy. The LED strip has a strong 3M adhesive backing. Peel, stick to any clean surface, plug in, connect to the app. The entire process takes under 10 minutes with zero tools." },
    { q: "Does the music sync work with Spotify and YouTube?", a: "Yes — the music sync uses your phone's microphone to detect any sound playing, so it works with Spotify, YouTube, Apple Music, or any audio source in your room." },
    { q: "Can I cut the strip to fit my room?", a: "Yes — the strip can be cut at designated cut points every few centimetres to fit any length. The remaining pieces can also be reconnected using the included connectors." },
  ],
  9: [
    { q: "What essential oils work best with this diffuser?", a: "Lavender for sleep, eucalyptus for energy, peppermint for focus, and citrus blends for mood lifting work exceptionally well. For the Pinterest 2026 Scent Stacking trend, try lavender + vanilla + sandalwood." },
    { q: "How large a room does it cover?", a: "It effectively scents rooms up to 30 square metres. For larger open-plan spaces, two units placed strategically create an even, consistent fragrance throughout." },
    { q: "Is the mist safe for children and pets?", a: "The mist itself is water-based and completely safe. Ensure the essential oils you use are pet-safe — lavender, frankincense, and chamomile are generally considered safe for households with pets." },
  ],
  10: [
    { q: "Why 316 stainless steel and not regular stainless steel?", a: "316 is surgical-grade stainless steel — the same used in medical equipment. It is completely non-reactive with all liquids, meaning zero metallic taste and zero chemical leaching into your drink." },
    { q: "Does the tea filter work for loose leaf tea?", a: "Yes — the built-in filter is specifically designed for loose leaf tea. Add your tea leaves directly into the bottle, fill with hot water, and drink straight from the bottle without any separate infuser needed." },
    { q: "Will it fit in standard car cup holders?", a: "Yes — the bottle is designed with standard cup holder dimensions in mind. It fits comfortably in car cup holders, bike bottle cages, and backpack side pockets." },
  ],
  11: [
    { q: "Do I need a separate streaming device for Netflix?", a: "No — the projector has 8,000+ built-in smart apps including Netflix, YouTube, Prime Video, Disney Plus, and more. You only need WiFi — no Fire Stick, Chromecast, or Apple TV required." },
    { q: "How bright is it in a room that is not completely dark?", a: "At 300 ANSI lumens, it performs well in dimmed rooms. For best results, use in a room where you can control the light. In a completely dark room the image quality is exceptional." },
    { q: "What is the screen size at different distances?", a: "At 1.6m distance you get an 80 inch screen. At 2m you get 100 inches. At 2.6m you achieve the maximum 130 inch cinema experience." },
  ],
  12: [
    { q: "Will the gold plating last or fade quickly?", a: "This uses premium 18K gold plating over a stainless steel base — not cheap zinc alloy like budget jewelry. With normal care, the gold finish lasts 2-3 years of daily wear before any fading." },
    { q: "Is it truly waterproof?", a: "Yes — the stainless steel core is fully waterproof. Wear it in the shower, swimming pool, gym, and ocean without concern. The gold plating is sealed and will not react to water." },
    { q: "Is it suitable for sensitive skin or metal allergies?", a: "Yes — the stainless steel base is hypoallergenic and nickel-free. Unlike cheap jewelry that causes green skin or rashes, this is safe for all skin types including those with metal sensitivities." },
  ],
  13: [
    { q: "How do I set them to Red White Blue for 4th of July?", a: "Open the app, select the colour mode, and tap the preset 4th of July scene. The lights immediately switch to a patriotic Red White Blue pattern that you can set to static, breathing, or music sync mode." },
    { q: "Are they truly waterproof for outdoor use?", a: "Yes — IP65 weatherproof rating. They are completely safe in rain, light moisture, and humidity. You can leave them installed outside permanently without bringing them in for weather." },
    { q: "Can I control them without the app using a remote?", a: "Yes — a physical remote control is included. You can switch colours, adjust brightness, change modes, and set the music sync on/off without using your phone at all." },
  ],
  14: [
    { q: "Do I need any special skills to build the balloon arch?", a: "None whatsoever. The kit includes a step-by-step guide. Most first-time users complete the full arch in under 20 minutes. The balloon strip makes sizing and spacing automatic." },
    { q: "How many balloons are in each colour?", a: "The 132-piece kit includes approximately 44 red, 44 white, and 44 blue balloons across different sizes and styles — round balloons, star foil balloons, and confetti balloons for a full layered effect." },
    { q: "How long will the arch stay inflated?", a: "Latex balloons stay fully inflated for 12-24 hours indoors. For outdoor use in heat, they may deflate slightly faster. The foil star balloons stay inflated for several days." },
  ],
}

export default function ShopNowPage() {
  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #0d1117 40%, #0a0f1e 100%)'}}>

      {/* Hero */}
      <section className="relative pt-32 pb-16 text-center overflow-hidden">
        {/* Background (self-hosted gradient — no third-party video/cookies) */}
        <div className="absolute inset-0" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #0d1117 40%, #0a0f1e 100%)'}} />
        {/* Overlay */}
        <div className="absolute inset-0" style={{background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(10,15,30,0.75) 50%, rgba(0,0,0,0.9) 100%)'}} />
        <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.08) 0%, transparent 70%)'}} />
        <div className="relative max-w-4xl mx-auto px-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-emerald-400/30 text-emerald-400 font-outfit text-sm mb-6"
            style={{background: 'rgba(16,185,129,0.08)'}}>
            <Zap className="w-4 h-4" />
            <span>Direct AliExpress Links · Affiliate Tracked · Best Prices</span>
          </div>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-slate-800 mb-4">
            Shop <span style={{background: 'linear-gradient(135deg, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Now</span>
          </h1>
          <p className="font-outfit text-lg mb-3" style={{color: '#94a3b8'}}>
            Click any product below — goes straight to AliExpress with our affiliate link.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            {[
              { icon: Shield, text: 'Verified Suppliers' },
              { icon: Truck, text: 'Ships Worldwide Free' },
              { icon: Star, text: '4.6-4.9 Rated' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 font-outfit text-sm" style={{color: '#64748b'}}>
                <item.icon className="w-4 h-4" style={{color: '#10b981'}} />
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-4xl mx-auto px-8 pb-24 space-y-10">
        {products.map((p, idx) => (
          <ProductShopCard key={p.id} product={p} index={idx} faqs={faqs[p.id] || []} />
        ))}
      </section>

      {/* Disclosure */}
      <div className="text-center pb-12 px-8">
        <p className="font-outfit text-xs" style={{color: '#334155'}}>
          ⚠️ Affiliate Disclosure: We earn a small commission when you purchase through our links. Your price stays exactly the same.
        </p>
      </div>
    </div>
  )
}

function ProductShopCard({ product: p, index, faqs }: {
  product: typeof products[0]; index: number; faqs: { q: string; a: string }[]
}) {
  const [imgSrc, setImgSrc] = useState(p.images[0])
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const accentColors: Record<string, string> = {
    rose: '#f43f5e', violet: '#8b5cf6', amber: '#f59e0b', emerald: '#10b981'
  }
  const accent = accentColors[p.badgeColor] || '#10b981'

  return (
    <div className="rounded-3xl overflow-hidden" style={{background: 'rgba(255,255,255,0.03)', border: `1px solid ${accent}30`}}>

      {/* Top accent line */}
      <div className="h-1 w-full" style={{background: `linear-gradient(90deg, ${accent}, transparent)`}} />

      <div className="p-8">
        {/* Product Header */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Image */}
          <div className="w-full md:w-56 h-56 rounded-2xl overflow-hidden flex-shrink-0"
            style={{border: `1px solid ${accent}20`}}>
            <img loading="lazy" decoding="async" src={imgSrc} alt={p.name} className="w-full h-full object-cover"
              onError={() => setImgSrc(p.fallback)} />
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">{p.emoji}</span>
              <span className="font-outfit text-xs uppercase tracking-widest px-3 py-1 rounded-full"
                style={{color: accent, background: `${accent}15`, border: `1px solid ${accent}30`}}>
                {p.category}
              </span>
            </div>
            <h2 className="font-playfair text-2xl font-bold text-slate-800 mb-2">{p.name}</h2>
            <p className="font-outfit text-sm mb-4" style={{color: '#94a3b8'}}>{p.tagline}</p>

            <div className="flex items-center gap-1 mb-4">
              {[...Array(Math.floor(p.rating))].map((_, i) => (
                <Star key={i} className="w-4 h-4" style={{fill: '#fbbf24', color: '#fbbf24'}} />
              ))}
              <span className="font-outfit text-sm ml-2" style={{color: '#64748b'}}>{p.rating} · {p.reviews.toLocaleString()} reviews</span>
            </div>

            <div className="flex items-end gap-4 mb-6">
              <div>
                <p className="font-outfit text-xs mb-1" style={{color: '#64748b'}}>Live Price</p>
                <p className="font-playfair text-xl font-bold text-slate-800">See on AliExpress →</p>
                <p className="font-outfit text-xs mt-1" style={{color: '#64748b'}}>{p.priceNote}</p>
              </div>
              <div className="ml-4">
                <p className="font-outfit text-xs mb-1" style={{color: '#64748b'}}>Affiliate ID</p>
                <p className="font-mono text-sm" style={{color: accent}}>{p.affiliateId}</p>
              </div>
            </div>

            <a href={p.affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-slate-800 font-outfit font-bold text-base transition-all hover:scale-105"
              style={{background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, boxShadow: `0 8px 32px ${accent}30`}}>
              <ShoppingCart className="w-5 h-5" />
              Buy on AliExpress
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-8">
          {p.features.map((f, i) => (
            <div key={i} className="flex items-start gap-2 font-outfit text-sm" style={{color: '#94a3b8'}}>
              <span style={{color: accent}} className="mt-0.5">✓</span> {f}
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div>
          <h3 className="font-playfair text-lg font-bold text-slate-800 mb-4">
            Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-xl overflow-hidden"
                style={{border: `1px solid ${accent}20`, background: 'rgba(255,255,255,0.02)'}}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left font-outfit font-semibold text-slate-800 text-sm hover:text-emerald-400 transition-colors">
                  <span>{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-4 h-4 flex-shrink-0 ml-2" style={{color: accent}} />
                    : <ChevronDown className="w-4 h-4 flex-shrink-0 ml-2" style={{color: '#64748b'}} />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 font-outfit text-sm leading-relaxed" style={{color: '#94a3b8'}}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
