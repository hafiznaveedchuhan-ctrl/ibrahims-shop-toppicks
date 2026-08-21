'use client'

import { useState } from 'react'
import Link from 'next/link'

// ─── Product Data ───────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    anchor: 'truck-art',
    video: 'iJoqr8qiyys',
    pdf: '/presentations/truck-art.pdf',
    preview: '/presentations/preview-truck-art.png',
    badge: 'Folk Art',
    badgeClass: 'badge-violet',
    emoji: '🎨',
    name: 'Pakistani Truck Art Desk Gift Set',
    tagline: 'The coworker gift nobody else will give',
    price: '$170',
    description:
      'Hand-painted pen holder + 6 coasters + decorative panel — painted entirely by hand by family artisans in Karachi. Bold folk art colors. No two sets ever identical.',
    highlights: ['8 pieces included', 'Gift-boxed & ready', '100% hand-painted', 'One-of-a-kind'],
    etsy: 'https://www.etsy.com/listing/4552598135',
    gradient: 'from-violet-500 to-purple-700',
    border: 'border-violet-200 hover:border-violet-400',
    glow: 'hover:shadow-violet-200',
  },
  {
    id: 2,
    anchor: 'mirror-cushion',
    video: 'Z5llbFeOBVc',
    pdf: '/presentations/mirror-cushion.pdf',
    preview: '/presentations/preview-mirror-cushion.png',
    badge: 'Mirror Work',
    badgeClass: 'badge-rose',
    emoji: '✨',
    name: 'Mirror Work Cushion Bundle',
    tagline: 'Centuries of South Asian craft on your sofa',
    price: '$165',
    description:
      'Set of 5 hand-embroidered shisha mirror-work cushion covers + Ajrak block-print runner. Each tiny mirror stitched by hand — your room transforms in every light.',
    highlights: ['5 covers + runner', 'Mirrors catch light', 'Hand-embroidered', 'Gift-boxed'],
    etsy: 'https://www.etsy.com/listing/4553019335',
    gradient: 'from-rose-500 to-pink-700',
    border: 'border-rose-200 hover:border-rose-400',
    glow: 'hover:shadow-rose-200',
  },
  {
    id: 3,
    anchor: 'ajrak-scarf',
    video: 'dCN7CQzHs6I',
    pdf: '/presentations/ajrak-scarf.pdf',
    preview: '/presentations/preview-ajrak-scarf.png',
    badge: 'UNESCO Heritage',
    badgeClass: 'badge-amber',
    emoji: '🧣',
    name: 'Ajrak Heritage Scarf Bundle',
    tagline: 'Wear centuries of Sindhi identity',
    price: '$150',
    description:
      '2 UNESCO-recognized Sindhi Ajrak block-print scarves + mirror-work pouch + gift box. 16-stage natural dye process. Wearable 10+ ways. 100% breathable cotton.',
    highlights: ['UNESCO certified', '16-stage process', '10+ ways to wear', 'Natural dyes'],
    etsy: 'https://www.etsy.com/listing/4553025701',
    gradient: 'from-amber-500 to-orange-600',
    border: 'border-amber-200 hover:border-amber-400',
    glow: 'hover:shadow-amber-200',
  },
  {
    id: 4,
    anchor: 'ralli-quilt',
    video: '1ERYRpNytJ8',
    pdf: '/presentations/ralli-quilt.pdf',
    preview: '/presentations/preview-ralli-quilt.png',
    badge: 'Folk Quilting',
    badgeClass: 'badge-emerald',
    emoji: '🛏️',
    name: 'Sindhi Ralli Patchwork Quilt',
    tagline: "100+ hours of women's folk art — in your bedroom",
    price: 'from $180',
    description:
      'Hand-stitched by women artisans in Karachi. Bold geometric patchwork — folk art of Sindh passed down for generations. Use as bedspread, sofa throw, or wall tapestry.',
    highlights: ['3 sizes available', '100% cotton', 'Reversible', 'Machine washable'],
    etsy: 'https://www.etsy.com/listing/4553039356',
    gradient: 'from-emerald-500 to-teal-700',
    border: 'border-emerald-200 hover:border-emerald-400',
    glow: 'hover:shadow-emerald-200',
  },
  {
    id: 5,
    anchor: 'spider-cot',
    video: 'D7kcQ0pIa_w',
    pdf: '/presentations/spider-web-crochet.pdf',
    preview: '/presentations/preview-spider-cot.png',
    badge: 'Handmade Bundle',
    badgeClass: 'badge-rose',
    emoji: '🕷️',
    name: 'Spider Web Crochet 3-Piece Bundle',
    tagline: 'Top + Jeans + Belt — complete outfit for $150',
    price: '$150',
    description:
      'Handmade spider web crochet top with dramatic bell sleeves + high-waist denim jeans + leather belt. Every top crocheted by hand in 8–12 hours. 14+ colors. Ships from Pakistan in a branded gift box.',
    highlights: ['3 pieces in one box', 'Top + Jeans + Belt', 'Handmade crochet', '14+ colors available'],
    etsy: 'https://www.etsy.com/listing/4559515884/handmade-crochet-spider-web-top-bundle',
    gradient: 'from-red-500 to-rose-700',
    border: 'border-red-200 hover:border-red-400',
    glow: 'hover:shadow-red-200',
  },
]


const SHOP_URL = 'https://www.etsy.com/shop/Ibrahimtoppicks'

export default function EtsyPhysicalClient() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [lightbox, setLightbox] = useState<{ imgs: string[]; idx: number; name: string } | null>(null)

  return (
    <main className="font-outfit bg-white min-h-screen">

      {/* ── INTRO: AUDIOS (LEFT) + MIND MAP (RIGHT) ─────────────── */}
      <section className="relative bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 pt-28 pb-14 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">

          {/* Founder tag */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold bg-white/10 text-white border border-white/20 backdrop-blur-sm">
              🇵🇰 Built by <strong className="text-violet-300">Hafiz Naveed Uddin</strong> · AI Cloud Native Architect · Karachi
            </span>
          </div>

          {/* Title */}
          <div className="text-center mb-10">
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white leading-tight mb-3">
              The Story Behind{' '}
              <span className="bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">
                Ibrahimtoppicks
              </span>
            </h2>
            <p className="text-purple-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              One AI Cloud Engineer. Pakistani family artisans. A complete global handmade brand —
              powered by AI workers running 24/7.
            </p>
          </div>

          {/* ── TWO COLUMNS: audios left | mind map right ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            {/* LEFT: English audio + Urdu audio stacked */}
            <div className="flex flex-col gap-5">

              {/* ── ENGLISH AUDIO (first / top) ── */}
              <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/30 flex items-center justify-center text-xl flex-shrink-0">
                    🎙️
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm leading-tight">
                      AI Rescues Endangered Pakistani Folk Arts
                    </p>
                    <span className="inline-block mt-1 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-full px-2 py-0.5">
                      🇬🇧 English
                    </span>
                  </div>
                </div>
                <p className="text-purple-200 text-sm leading-relaxed mb-4">
                  How Hafiz Naveed Uddin — AI Cloud Native Architect — built a complete
                  global artisan business from Karachi using AI workers, rescuing
                  Pakistan&apos;s endangered folk art traditions for the world.
                </p>
                <audio controls className="w-full rounded-xl" style={{ accentColor: '#10b981' }}>
                  <source src="/audio/craft-story-english.m4a" type="audio/mp4" />
                  Your browser does not support the audio element.
                </audio>
              </div>

              {/* ── URDU AUDIO (below) ── */}
              <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/30 flex items-center justify-center text-xl flex-shrink-0">
                    🎙️
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm leading-tight" dir="rtl">
                      اے آئی سے پاکستانی دستکاری، عالمی فروخت
                    </p>
                    <span className="inline-block mt-1 text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full px-2 py-0.5">
                      🇵🇰 اردو
                    </span>
                  </div>
                </div>
                <p className="text-purple-200 text-sm leading-relaxed mb-4">
                  Hafiz Naveed Uddin ki awaaz mein — Pakistani craft ko AI ke zariye
                  duniya tak pohanchane ki kahani. Karachi ke artisans aur global market
                  ka seedha connection.
                </p>
                <audio controls className="w-full rounded-xl" style={{ accentColor: '#8b5cf6' }}>
                  <source src="/audio/pakistan-craft-story.m4a" type="audio/mp4" />
                  Your browser does not support the audio element.
                </audio>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: 'Products', value: '5' },
                  { label: 'AI Workers', value: '24/7' },
                  { label: 'Countries', value: '5+' },
                  { label: 'Shipping', value: 'FREE' },
                ].map((s) => (
                  <div key={s.label} className="text-center rounded-xl bg-white/5 py-3 border border-white/10">
                    <p className="font-bold text-violet-300 text-base">{s.value}</p>
                    <p className="text-purple-300 text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: NotebookLM Mind Map */}
            <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/30 flex items-center justify-center text-xl flex-shrink-0">
                  🧠
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Ibrahimtoppicks — Mind Map</p>
                  <p className="text-purple-300 text-xs mt-0.5">Generated by NotebookLM AI · Full Brand Architecture</p>
                </div>
              </div>
              <p className="text-purple-200 text-sm leading-relaxed mb-4">
                The complete AI-powered architecture of Ibrahimtoppicks — founder model,
                heritage crafts, core products, AI workforce tasks, and customer experience
                — mapped and visualised by Google NotebookLM.
              </p>
              {/* Mind map image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/notebooklm-mindmap.jpg"
                alt="Ibrahimtoppicks NotebookLM Mind Map — Full brand architecture by Hafiz Naveed Uddin"
                className="w-full rounded-xl border border-white/10 object-contain bg-slate-900"
                style={{ minHeight: '280px' }}
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {['Founder & Business Model', 'Heritage Crafts', 'Core Products', 'AI Workforce Tasks', 'Customer Experience'].map((tag) => (
                  <span key={tag} className="text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-3 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Badge row */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {[
              '🤖 AI-Native Business',
              '🏭 No Human Employees',
              '🛒 Etsy Verified Shop',
              '✈️ FREE DHL Worldwide',
              '🔒 Duties Pre-Paid',
            ].map((b) => (
              <span key={b} className="text-xs font-semibold text-purple-200 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 pt-32 pb-20 px-4">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm bg-white/10 text-white border border-white/20 backdrop-blur-sm">
            🇵🇰 Handmade in Karachi · FREE Worldwide DHL Shipping
          </span>

          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Pakistani Artisan{' '}
            <span className="bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">
              Handmade Products
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-purple-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Centuries-old craft traditions from Karachi — truck art, mirror work, Ajrak block
            printing, and Ralli quilting — now shipped directly to your door worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#products" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg">
              Explore All Products ↓
            </a>
            <a href={SHOP_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-300">
              🛒 Visit Etsy Shop
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {['FREE DHL Shipping', 'Duties Pre-Paid', '30-Day Returns', 'Handmade in Karachi'].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-sm text-purple-100 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
                <span className="text-emerald-400">✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG / CULTURAL STORY ───────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-violet-50 text-violet-700 border border-violet-200 mb-4">
            📖 Our Story
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            The Craft Pakistan Is Famous For — Finally Shipped Worldwide
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            A deep look at the artisan traditions behind every product we sell.
          </p>
        </div>

        <div className="text-slate-700 leading-relaxed space-y-6 text-base sm:text-lg">
          <p>
            Walk through the streets of Karachi and you will see it everywhere — trucks painted
            in electric blues, roses, peacocks, and geometric swirls so vivid they look like
            moving murals. This is <strong>Pakistani truck art</strong>, a folk tradition more
            than 70 years old, and one of the most visually spectacular craft forms on earth.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">
            Why We Started Ibrahimtoppicks
          </h2>
          <p>
            The artisans behind these traditions — the painters, the embroiderers, the
            block-printers, the quilters — have been creating masterpieces for generations.
            But their market has always been local. The global buyer who would treasure their
            work had no way to find it.
          </p>
          <p>
            We built <strong>Ibrahimtoppicks</strong> to change that. Every product in our
            physical shop is made by family artisans in Karachi — no factories, no mass
            production, no middlemen. Real hands. Real craft. Real stories.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">
            4 Craft Traditions. Hundreds of Years of History.
          </h2>
          <p>
            <strong>Truck Art</strong> — Originating in the 1920s as decorative painting on
            transport vehicles, Pakistani truck art has evolved into one of the world&apos;s most
            recognizable folk art styles. Bold florals, birds, geometric patterns, and vivid
            color combinations are painted entirely by hand.
          </p>
          <p>
            <strong>Shisha Mirror Work</strong> — An ancient South Asian embroidery technique
            where tiny glass mirrors (shisha) are individually hand-stitched into fabric.
            Each mirror is believed to reflect away negativity and invite good fortune. A single
            cushion cover takes our artisans 3 full days to complete.
          </p>
          <p>
            <strong>Ajrak Block Printing</strong> — Recognized by UNESCO as intangible
            cultural heritage, Ajrak is Sindh&apos;s most treasured textile. Each piece passes
            through up to 16 stages of hand block-printing using natural indigo and madder
            vegetable dyes — a process taking 7+ days per piece.
          </p>
          <p>
            <strong>Sindhi Ralli Quilting</strong> — The word &quot;Ralli&quot; means &quot;to mix.&quot; Women
            artisans of Sindh have been hand-stitching bold geometric patchwork quilts for
            generations, passing the skill mother to daughter. Each quilt takes 100+ hours
            to complete and softens beautifully with every wash.
          </p>

          <h2 className="font-playfair text-2xl font-bold text-slate-900 mt-10 mb-3">
            What Makes Our Products Different
          </h2>
          <ul className="space-y-2 list-none pl-0">
            {[
              '🚚 FREE worldwide DHL shipping — delivered to USA, UK, Canada, Australia, NZ',
              '🛃 Duties and taxes pre-paid — zero customs surprise at your door',
              '🎁 Gift-boxed and ready to give — no wrapping needed',
              '♻️ 30-day hassle-free returns',
              '🤝 Every purchase directly supports artisan families in Karachi',
              '🌿 Natural materials — 100% cotton, natural dyes, handcrafted wood',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-700">
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-gradient-to-r from-violet-50 to-rose-50 border border-violet-100 rounded-2xl p-6 mt-8">
            <p className="text-slate-800 font-medium text-center">
              &quot;When you buy from Ibrahimtoppicks, you are not buying décor.
              You are buying a piece of living cultural heritage — and directly
              supporting the artisan family who made it.&quot;
            </p>
          </div>

          <div className="text-center pt-4">
            <Link href="/blog/pakistani-handmade-artisan-products-guide/"
              className="inline-flex items-center gap-2 text-violet-700 font-semibold hover:text-violet-900 transition-colors">
              📖 Read the full artisan guide on our blog →
            </Link>
          </div>
        </div>
      </section>

      {/* ── PER-PRODUCT SHOWCASE: VIDEO + PRESENTATION ───────────── */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-rose-50 text-rose-700 border border-rose-200 mb-4">
              🎬 Watch &amp; Explore
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              See Every Masterpiece in Motion
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              A short film and a full visual presentation for each handmade collection — watch, explore, then shop.
            </p>
          </div>

          <div className="space-y-16">
            {PRODUCTS.map((product, idx) => (
              <div key={product.id} className="scroll-mt-32">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className={`${product.badgeClass} text-xs font-bold px-3 py-1 rounded-full`}>
                    {product.badge}
                  </span>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-slate-900">
                    <span className="mr-1">{product.emoji}</span> {product.name}
                  </h3>
                </div>

                {/* Video + Presentation grid (alternating) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  {/* Video */}
                  <div className={idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="relative w-full rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 bg-black" style={{ paddingBottom: '56.25%' }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${product.video}`}
                        title={`${product.name} — video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <p className="text-center text-xs text-slate-400 mt-2">▶ Watch the {product.name} film</p>
                  </div>

                  {/* Presentation */}
                  <div className={idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}>
                    <a
                      href={product.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group block relative rounded-2xl overflow-hidden border-2 ${product.border} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
                    >
                      <img
                        src={product.preview}
                        alt={`${product.name} presentation preview`}
                        className="w-full h-auto"
                        loading="lazy"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-colors duration-300 flex items-center justify-center">
                        <span className={`opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm`}>
                          📊 View Full Presentation
                        </span>
                      </div>
                      {/* Corner badge */}
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow">
                        📊 Visual Story
                      </span>
                    </a>
                    <div className="flex items-center justify-center gap-4 mt-3">
                      <a href={product.pdf} target="_blank" rel="noopener noreferrer"
                        className="text-sm font-semibold text-violet-700 hover:text-violet-900 transition-colors">
                        📊 Open presentation
                      </a>
                      <span className="text-slate-300">|</span>
                      <a href={product.etsy} target="_blank" rel="noopener noreferrer"
                        className="text-sm font-semibold text-rose-600 hover:text-rose-800 transition-colors">
                        🛒 Buy on Etsy →
                      </a>
                    </div>
                  </div>
                </div>

                {/* 10-image gallery */}
                <div className="mt-8">
                  <p className="text-sm font-semibold text-slate-500 mb-3 flex items-center gap-2">
                    <span>📸</span> Product Gallery — tap any image to enlarge
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-3">
                    {Array.from({ length: 10 }, (_, i) => `/gallery/${product.anchor}/${String(i + 1).padStart(2, '0')}.jpg`).map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            imgs: Array.from({ length: 10 }, (_, k) => `/gallery/${product.anchor}/${String(k + 1).padStart(2, '0')}.jpg`),
                            idx: i,
                            name: product.name,
                          })
                        }
                        className={`group relative aspect-[4/5] rounded-xl overflow-hidden border-2 ${product.border} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5`}
                      >
                        <img
                          src={src}
                          alt={`${product.name} — photo ${i + 1}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors duration-300 flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 text-white text-lg transition-opacity duration-300">🔍</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT CARDS ─────────────────────────────────────────── */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
            🛒 Shop on Etsy
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            5 Handmade Collections
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Each piece made by family artisans in Karachi. Click any product to buy on Etsy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <a
              key={product.id}
              id={product.anchor}
              href={product.etsy}
              target="_blank"
              rel="noopener noreferrer"
              style={{ scrollMarginTop: '130px' }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative flex flex-col bg-white rounded-2xl border-2 ${product.border} shadow-lg ${product.glow} hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 cursor-pointer`}
            >
              <div className={`h-2 w-full bg-gradient-to-r ${product.gradient}`} />

              <div className="px-5 pt-5 pb-0">
                <span className={`${product.badgeClass} text-xs font-bold px-3 py-1 rounded-full`}>
                  {product.badge}
                </span>
              </div>

              <div className="px-5 pt-4 pb-3">
                <div className="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110 inline-block">
                  {product.emoji}
                </div>
                <h3 className="font-playfair text-lg font-bold text-slate-900 leading-snug mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-500 italic mb-3">{product.tagline}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="px-5 py-3 flex-1">
                <div className="flex flex-wrap gap-2">
                  {product.highlights.map((h) => (
                    <span key={h} className="text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                <span className="font-bold text-xl text-slate-900">{product.price}</span>
                <span className={`inline-flex items-center gap-1.5 btn-primary text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-300 ${hoveredCard === product.id ? 'opacity-100' : 'opacity-90'}`}>
                  Buy on Etsy →
                </span>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none rounded-2xl`} />
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg">
            🛒 View All on Etsy Shop
          </a>
          <p className="text-slate-400 text-sm mt-3">FREE DHL shipping · Duties pre-paid · 30-day returns</p>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-10">
            Why Buy From Ibrahimtoppicks?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: '🌍', title: 'FREE Worldwide Shipping', desc: 'DHL Express to USA, UK, Canada, Australia & New Zealand. No minimum order.' },
              { icon: '🛃', title: 'Duties Pre-Paid', desc: 'Zero customs surprises. All import duties and taxes are already included in your price.' },
              { icon: '🤝', title: 'Direct Artisan Support', desc: 'Every purchase goes directly to family artisans in Karachi — no middlemen, no factories.' },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left hover:bg-white/10 transition-all duration-300">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-playfair text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-purple-200 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG CTA ──────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 py-14 text-center">
        <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
          Want to Learn More About Pakistani Craft?
        </h2>
        <p className="text-slate-500 mb-6 text-lg">
          Read our deep-dive blog post on the heritage, history, and artisans behind every product.
        </p>
        <Link href="/blog/pakistani-handmade-artisan-products-guide/"
          className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg">
          📖 Read the Full Guide
        </Link>
      </section>

      {/* ── LIGHTBOX MODAL ────────────────────────────────────────── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center transition-colors"
          >
            ×
          </button>

          {/* Prev */}
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx - 1 + lb.imgs.length) % lb.imgs.length } : lb))
            }}
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center transition-colors"
          >
            ‹
          </button>

          {/* Image */}
          <div className="max-w-3xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightbox.imgs[lightbox.idx]}
              alt={`${lightbox.name} — photo ${lightbox.idx + 1}`}
              className="max-w-full max-h-[78vh] rounded-2xl shadow-2xl object-contain"
            />
            <p className="text-white/80 text-sm mt-3">
              {lightbox.name} — {lightbox.idx + 1} / {lightbox.imgs.length}
            </p>
          </div>

          {/* Next */}
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              setLightbox((lb) => (lb ? { ...lb, idx: (lb.idx + 1) % lb.imgs.length } : lb))
            }}
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl flex items-center justify-center transition-colors"
          >
            ›
          </button>
        </div>
      )}

    </main>
  )
}
