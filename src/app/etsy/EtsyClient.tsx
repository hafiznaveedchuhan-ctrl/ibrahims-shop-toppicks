'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import * as Lucide from 'lucide-react'
import { ArrowRight, Download, Star, Check, Clock, Store, Play } from 'lucide-react'
import { etsyItems, ETSY_CATEGORIES, ETSY_SHOP } from '@/lib/etsy-data'
import { track } from '@/lib/analytics'

const ETSY_ORANGE = '#F1641E'

// Live 35%-off sale (mirrors the Etsy shop; ends Sep 27). Toggle active:false to end.
const PROMO = { active: true, percent: 35, ends: 'September 27' }

// Own Etsy shop (not affiliate) — nofollow keeps link equity in-site.
const ETSY_REL = 'noopener noreferrer nofollow'

type Faq = { q: string; a: string }

function Icon({ name, color, className }: { name: string; color: string; className?: string }) {
  const Cmp = (Lucide as Record<string, any>)[name] ?? Lucide.Sparkles
  return <Cmp className={className ?? 'w-6 h-6'} style={{ color }} strokeWidth={2} />
}

function Sparkle({ className, color = ETSY_ORANGE }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z" fill={color} />
    </svg>
  )
}

/* ---- Featured live products ---- */
type Media = { type: 'video' | 'youtube' | 'image'; src: string; poster?: string; label: string }
type Badge = { icon: string; label: string }
type Tracker = { key: string; name: string; blurb: string; price: string; originalPrice?: string; link: string; blogSlug: string; badges: Badge[]; features: string[]; media: Media[] }

const TRACKERS: Tracker[] = [
  {
    key: 'migraine',
    name: 'Migraine & Headache Tracker',
    blurb: 'A complete printable diary to log every attack, uncover your triggers, and walk into your next doctor visit fully prepared.',
    price: '$6.49',
    originalPrice: '$9.99',
    link: 'https://www.etsy.com/listing/4536555828/migraine-tracker-printable-headache',
    blogSlug: 'migraine-tracker-printable',
    badges: [{ icon: 'FileText', label: '14 Pages' }, { icon: 'Layers', label: '4 Sizes' }, { icon: 'Palette', label: '3 Colours' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Daily & weekly logs', 'Monthly + yearly overview', 'Trigger Pattern Finder', 'Food & sleep tracker', 'Doctor visit summary', 'Self-care & affirmations'],
    media: [
      { type: 'youtube', src: 'p1gwZm_zqEY', label: 'Video' },
      { type: 'image', src: '/images/etsy/migraine-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/migraine-inside.jpg', label: "What's inside" },
      { type: 'image', src: '/images/etsy/migraine-sizes.jpg', label: 'Sizes' },
      { type: 'image', src: '/images/etsy/migraine-colours.jpg', label: 'Colours' },
      { type: 'image', src: '/images/etsy/migraine-lifestyle.jpg', label: 'In use' },
    ],
  },
  {
    key: 'pcos',
    name: 'PCOS Balance & Symptom Tracker',
    blurb: 'An 18-page printable to log symptoms, cycle, blood sugar and labs — with an insulin log and pattern finder most trackers skip. Spot your triggers and walk in prepared.',
    price: '$5.85',
    originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4538484692/pcos-symptom-tracker-insulin-cycle',
    blogSlug: 'pcos-tracker-printable',
    badges: [{ icon: 'FileText', label: '18 Pages' }, { icon: 'Layers', label: '4 Sizes' }, { icon: 'Palette', label: '3 Colours' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Daily symptom + cycle log', 'Insulin & blood-sugar log', 'Labs & bloodwork tracker', 'Symptom Pattern Finder', 'Meal & movement logs', 'Doctor visit summary'],
    media: [
      { type: 'youtube', src: '6CFMMcgGHzs', label: 'Video' },
      { type: 'image', src: '/images/etsy/pcos-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/pcos-inside.jpg', label: "What's inside" },
      { type: 'image', src: '/images/etsy/pcos-bloodsugar.jpg', label: 'Blood sugar' },
      { type: 'image', src: '/images/etsy/pcos-labs.jpg', label: 'Labs' },
      { type: 'image', src: '/images/etsy/pcos-sizes.jpg', label: 'Sizes' },
      { type: 'image', src: '/images/etsy/pcos-colours.jpg', label: 'Colours' },
    ],
  },
  {
    key: 'chronic',
    name: 'Chronic Illness Symptom & Flare Tracker',
    blurb: 'An 18-page printable for pain, fatigue and flares — with a body map, energy/spoons tracker and doctor summary. For the days no one else understands.',
    price: '$5.85',
    originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4538829864/chronic-illness-symptom-tracker-pain',
    blogSlug: 'chronic-illness-tracker-printable',
    badges: [{ icon: 'FileText', label: '18 Pages' }, { icon: 'Layers', label: '4 Sizes' }, { icon: 'Palette', label: '3 Colours' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Daily pain & fatigue log', 'Energy / spoons tracker', 'Pain body map', 'Flare tracker', 'Trigger Pattern Finder', 'Doctor visit summary'],
    media: [
      { type: 'youtube', src: 'ur0HBVJkx1c', label: 'Video' },
      { type: 'image', src: '/images/etsy/chronic-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/chronic-bodymap.jpg', label: 'Body map' },
      { type: 'image', src: '/images/etsy/chronic-spoons.jpg', label: 'Spoons' },
      { type: 'image', src: '/images/etsy/chronic-flare.jpg', label: 'Flare' },
      { type: 'image', src: '/images/etsy/chronic-inside.jpg', label: "What's inside" },
    ],
  },
  {
    key: 'adhd',
    name: 'ADHD Command Center',
    blurb: 'A bold planner + tracker built for how ADHD brains actually work — daily launch pad, dopamine menu, done list, habit streaks and an overwhelm reset.',
    price: '$7.80',
    originalPrice: '$12.00',
    link: 'https://www.etsy.com/listing/4538837295/adhd-planner-printable-dopamine-habit',
    blogSlug: 'adhd-planner-printable',
    badges: [{ icon: 'FileText', label: '19 Pages' }, { icon: 'Layers', label: '4 Sizes' }, { icon: 'Palette', label: '3 Colours' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Daily Launch Pad (60-sec plan)', 'Dopamine Menu', 'The DONE List', 'Focus & body-doubling log', 'Habit streaks + reward bank', 'Overwhelm Reset'],
    media: [
      { type: 'youtube', src: 'QrpsxEMBhis', label: 'Video' },
      { type: 'image', src: '/images/etsy/adhd-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/adhd-dopamine.jpg', label: 'Dopamine Menu' },
      { type: 'image', src: '/images/etsy/adhd-inside.jpg', label: "What's inside" },
      { type: 'image', src: '/images/etsy/adhd-done.jpg', label: 'Done List' },
      { type: 'image', src: '/images/etsy/adhd-habit.jpg', label: 'Habits' },
      { type: 'image', src: '/images/etsy/adhd-sizes.jpg', label: 'Sizes' },
      { type: 'image', src: '/images/etsy/adhd-colours.jpg', label: 'Colours' },
    ],
  },
  {
    key: 'reset',
    name: 'The 30-Day Body Reset',
    blurb: 'A kind, sustainable fat-loss + healthy-habit planner and tracker for women of every age, size and shape — no crash diets. Track the 5 habits that actually work, plus the wins the scale can’t see.',
    price: '$5.85',
    originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4539383141/30-day-body-reset-planner-habit-fat-loss',
    blogSlug: '30-day-body-reset-printable',
    badges: [{ icon: 'FileText', label: '19 Pages' }, { icon: 'Layers', label: '4 Sizes' }, { icon: 'Palette', label: '3 Colours' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Daily planner + tracker', 'The 5 daily fat-loss levers', '30-day habit grid (8 habits)', 'Measurements & non-scale wins', 'Meal, movement & sleep logs', 'Protein + fibre cheat sheet'],
    media: [
      { type: 'youtube', src: 'GaTJ_5maBHw', label: 'Video' },
      { type: 'image', src: '/images/etsy/reset-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/reset-levers.jpg', label: '5 Levers' },
      { type: 'image', src: '/images/etsy/reset-daily.jpg', label: 'Daily tracker' },
      { type: 'image', src: '/images/etsy/reset-habit.jpg', label: 'Habit grid' },
      { type: 'image', src: '/images/etsy/reset-measure.jpg', label: 'Measurements' },
      { type: 'image', src: '/images/etsy/reset-inside.jpg', label: "What's inside" },
      { type: 'image', src: '/images/etsy/reset-sizes.jpg', label: 'Sizes' },
      { type: 'image', src: '/images/etsy/reset-colours.jpg', label: 'Colours' },
    ],
  },
  {
    key: 'fitness',
    name: 'Fitness Coach Instagram Templates',
    blurb: '70 editable Canva templates built for fitness, personal training and wellness coaches who want a premium, consistent feed that actually attracts clients — swap the text and photos, then post.',
    price: '$15.60',
    originalPrice: '$24.00',
    link: 'https://www.etsy.com/listing/4546422979/fitness-coach-instagram-templates-canva',
    blogSlug: 'fitness-coach-instagram-templates',
    badges: [{ icon: 'LayoutTemplate', label: '70 Templates' }, { icon: 'Palette', label: '3 Colourways' }, { icon: 'Instagram', label: 'Feed + Stories + Carousels' }, { icon: 'Download', label: 'Instant Download' }],
    features: ['Feed posts — quotes, tips, before & after', 'Nutrition & workout content', 'Client-getters — free call, lead magnet, challenge promo', 'Carousels that get saved & shared', 'Stories — polls, Q&A, link-in-bio', 'Works in free Canva, no subscription'],
    media: [
      { type: 'youtube', src: '30Z50QRg97g', label: 'Video' },
      { type: 'image', src: '/images/etsy/fitness-hero.jpg', label: 'Cover' },
      { type: 'image', src: '/images/etsy/fitness-feed.jpg', label: 'Feed preview' },
      { type: 'image', src: '/images/etsy/fitness-inside.jpg', label: "What's inside" },
      { type: 'image', src: '/images/etsy/fitness-types.jpg', label: 'Template types' },
      { type: 'image', src: '/images/etsy/fitness-freecanva.jpg', label: 'Free in Canva' },
      { type: 'image', src: '/images/etsy/fitness-how.jpg', label: 'How it works' },
      { type: 'image', src: '/images/etsy/fitness-whofor.jpg', label: 'Who it is for' },
    ],
  },
]

function FeaturedTracker({ t }: { t: Tracker }) {
  const [active, setActive] = useState(0)
  const cur = t.media[active]
  return (
    <section id={t.key} className="px-4 sm:px-6 pb-10 scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl overflow-hidden border shadow-lg bg-white" style={{ borderColor: 'rgba(241,100,30,0.18)' }}>
          <div className="grid md:grid-cols-2">
            <div className="p-4 sm:p-7 min-w-0" style={{ background: '#fff7f2' }}>
              <div className="relative w-full rounded-2xl overflow-hidden border bg-white" style={{ borderColor: 'rgba(241,100,30,0.15)', aspectRatio: '1 / 1' }}>
                {cur.type === 'video' ? (
                  <video key={cur.src} className="absolute inset-0 w-full h-full object-cover" src={cur.src} poster={cur.poster} controls playsInline preload="none" />
                ) : cur.type === 'youtube' ? (
                  <iframe key={cur.src} className="absolute inset-0 w-full h-full" src={`https://www.youtube.com/embed/${cur.src}`}
                    title={`${t.name} — video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen loading="lazy" />
                ) : (
                  <img src={cur.src} alt={`${t.name} — ${cur.label}`} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                )}
              </div>
              <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                {t.media.map((m, i) => {
                  const thumb = m.type === 'video' ? (m.poster as string) : m.type === 'youtube' ? (m.poster ?? `https://img.youtube.com/vi/${m.src}/hqdefault.jpg`) : m.src
                  return (
                    <button key={m.src} onClick={() => setActive(i)} aria-label={m.label}
                      className="relative shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all"
                      style={{ borderColor: active === i ? ETSY_ORANGE : 'rgba(0,0,0,0.08)' }}>
                      <img src={thumb} alt={m.label} className="w-full h-full object-cover" loading="lazy" />
                      {(m.type === 'video' || m.type === 'youtube') && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/25"><Play className="w-5 h-5 text-white" fill="white" /></span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="p-6 sm:p-9 flex flex-col justify-center min-w-0">
              <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-bold mb-4 -rotate-2 bg-white"
                style={{ color: '#059669', border: '2px dashed rgba(16,185,129,0.4)' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: '#10b981' }} /> LIVE ON ETSY
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-2">{t.name}</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">{t.blurb}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {t.badges.map((b, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(241,100,30,0.08)', color: '#b8461a', border: '1px solid rgba(241,100,30,0.2)' }}>
                    <Icon name={b.icon} color="#b8461a" className="w-3.5 h-3.5" /> {b.label}
                  </span>
                ))}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-6">
                {t.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: ETSY_ORANGE }} /> {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900">{t.price}</span>
                  {t.originalPrice && <span className="text-base font-medium text-slate-400 line-through">{t.originalPrice}</span>}
                  {t.originalPrice && PROMO.active && <span className="text-xs font-bold" style={{ color: '#059669' }}>{PROMO.percent}% off</span>}
                </span>
                <a href={t.link} target="_blank" rel={ETSY_REL}
                  onClick={() => track('etsy_buy_click', { product: t.name, listing: t.link, price: t.price, source: 'featured' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white transition-all hover:-translate-y-0.5 active:translate-y-0.5"
                  style={{ background: ETSY_ORANGE, boxShadow: '0 4px 0 #b8461a, 0 8px 16px rgba(241,100,30,0.22)' }}>
                  <Store className="w-5 h-5" /> Buy on Etsy <ArrowRight className="w-4 h-4" />
                </a>
                <Link href={`/blog/${t.blogSlug}/`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold transition-all hover:-translate-y-0.5 active:translate-y-0.5"
                  style={{ color: ETSY_ORANGE, border: `2px solid ${ETSY_ORANGE}`, background: 'transparent' }}>
                  <Icon name="BookOpen" color={ETSY_ORANGE} className="w-4 h-4" /> Read the blog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function EtsyClient({ faqs = [] }: { faqs?: Faq[] }) {
  const [active, setActive] = useState<string>('All')
  const [showStickyBar, setShowStickyBar] = useState(false)
  const cats = ['All', ...ETSY_CATEGORIES]
  const shown = active === 'All' ? etsyItems : etsyItems.filter(i => i.category === active)

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 620)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(180deg,#fff7f2 0%,#ffffff 40%)' }}>

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 md:pt-44 pb-14 px-4 sm:px-6">
        {/* Background video */}
        <div className="absolute inset-0 -z-10 bg-[#fff7f2]">
          <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline preload="auto">
            <source src="/media/etsy-hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 90% at 50% 45%, rgba(255,250,246,0.95) 0%, rgba(255,248,244,0.9) 60%, rgba(255,247,242,0.75) 100%)' }} />
          {/* Extra scrim over the top strip — hides the source clip's own caption burn-in */}
          <div className="absolute inset-x-0 top-0" style={{ height: '32%', background: 'linear-gradient(180deg, rgba(255,248,244,0.97) 0%, rgba(255,248,244,0) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0 h-24" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 100%)' }} />
        </div>

        {/* Decorative sparkles */}
        <Sparkle className="hidden sm:block absolute top-24 left-[7%] w-6 h-6 opacity-70 animate-pulse" />
        <Sparkle className="hidden sm:block absolute top-44 right-[9%] w-8 h-8 opacity-50 animate-pulse" color="#f59e0b" />
        <Sparkle className="hidden md:block absolute bottom-10 left-[18%] w-5 h-5 opacity-50" color="#10b981" />

        <div className="relative max-w-5xl mx-auto text-center">
          {PROMO.active && (
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-extrabold text-white shadow-lg"
                style={{ background: `linear-gradient(90deg, ${ETSY_ORANGE}, #f59e0b)` }}>
                🔥 {PROMO.percent}% OFF EVERYTHING · Sale ends {PROMO.ends}
              </span>
            </div>
          )}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-5 -rotate-2 bg-white"
            style={{ color: '#059669', border: '2px dashed rgba(16,185,129,0.45)' }}>
            <Store className="w-4 h-4" /> Now live on Etsy
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4" style={{ color: '#1f1f1f' }}>
            Instant-Download <span className="font-serif italic" style={{ color: ETSY_ORANGE }}>Printables &amp; Trackers</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-7">
            Beautifully simple digital downloads that solve real problems — health &amp; pet trackers,
            planners, printables and templates. Made once, yours forever, ready to print in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="#shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white transition-all hover:-translate-y-0.5 active:translate-y-0.5"
              style={{ background: ETSY_ORANGE, boxShadow: '0 5px 0 #b8461a, 0 10px 20px rgba(241,100,30,0.25)' }}>
              <Store className="w-5 h-5" /> Shop 35% Off ↓
            </a>
            <a href={ETSY_SHOP} target="_blank" rel={ETSY_REL}
              onClick={() => track('etsy_shop_click', { source: 'hero' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold transition-all hover:-translate-y-0.5 active:translate-y-0.5 bg-white"
              style={{ color: ETSY_ORANGE, border: `2px solid ${ETSY_ORANGE}` }}>
              ★ See our Etsy reviews
            </a>
          </div>

          {/* Quick-shop chips → jump straight to each live product */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            {TRACKERS.map(t => (
              <a key={t.key} href={`#${t.key}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-full transition-all hover:-translate-y-0.5 bg-white"
                style={{ color: '#b8461a', border: `1px solid ${ETSY_ORANGE}44` }}>
                {t.name.replace(' Tracker', '').replace(' & Symptom', '').replace('The ', '')}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Download className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Instant download</span>
            <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Print unlimited</span>
            <span className="inline-flex items-center gap-1.5"><Star className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Made with care</span>
          </div>
        </div>

        {/* Founder card */}
        <div className="relative flex justify-center mt-10 px-2">
          <div className="flex items-center gap-4 bg-white/90 backdrop-blur rounded-2xl pl-3 pr-5 py-3 shadow-lg border max-w-xl"
            style={{ borderColor: 'rgba(241,100,30,0.15)' }}>
            <img src="/images/etsy/founder-photo.jpg" alt="Hafiz — founder of Ibrahim's Shop"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0" />
            <p className="text-left">
              <span className="font-serif italic block text-sm sm:text-base leading-snug text-slate-900">
                “Every product here is made, tested and shipped by me — no dropshipping, no filler.”
              </span>
              <span className="text-xs sm:text-sm text-slate-500">— Hafiz, founder of Ibrahim&apos;s Shop</span>
            </p>
          </div>
        </div>
      </section>

      {/* GUARANTEE BAND */}
      <section className="bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100">
          {[
            { icon: '⚡', title: 'Instant Download', sub: 'Files ready the moment you buy' },
            { icon: '🖨️', title: 'Print Unlimited', sub: 'Yours forever — print any time' },
            { icon: '🔒', title: 'Secure Etsy Checkout', sub: 'Etsy Purchase Protection' },
            { icon: '📱', title: 'Any Device', sub: 'Phone, tablet, laptop or print' },
          ].map((f) => (
            <div key={f.title} className="bg-white px-4 py-5 text-center">
              <div className="text-2xl mb-1">{f.icon}</div>
              <p className="font-bold text-slate-900 text-sm leading-tight">{f.title}</p>
              <p className="text-slate-500 text-xs mt-0.5">{f.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Shop heading + reassurance */}
      <section id="shop" className="px-4 sm:px-6 pt-14 pb-2 text-center" style={{ scrollMarginTop: '80px' }}>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-4 bg-white"
          style={{ color: ETSY_ORANGE, border: '2px dashed rgba(241,100,30,0.35)' }}>
          <Store className="w-4 h-4" /> Shop the Live Trackers
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">Instant-Download Trackers — Now 35% Off</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Tap any &ldquo;Buy on Etsy&rdquo; and you go{' '}
          <strong className="text-slate-700">straight to that exact listing</strong> — secure Etsy checkout, instant download.
        </p>
      </section>

      {/* Featured live products */}
      {TRACKERS.map(t => <FeaturedTracker key={t.key} t={t} />)}

      {/* Category filter */}
      <section className="px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-2.5 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
              style={active === c
                ? { background: ETSY_ORANGE, color: '#fff' }
                : { background: '#fff', color: '#555', border: '1px solid #eee' }}>
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {shown.map(item => (
            <div key={item.id}
              className="group bg-white rounded-2xl p-6 flex flex-col border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center"
                  style={{ background: `${item.accent}14` }}>
                  <Icon name={item.icon} color={item.accent} />
                </span>
                {item.badge && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full rotate-2"
                    style={{ background: `${item.accent}14`, color: item.accent, border: `1.5px dashed ${item.accent}55` }}>{item.badge}</span>
                )}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: item.accent }}>
                {item.category}
              </span>
              <h3 className="text-lg font-bold text-slate-900 leading-snug mb-1">{item.name}</h3>
              <p className="text-sm font-medium text-slate-500 mb-3">{item.tagline}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">{item.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="flex items-baseline gap-1.5">
                  <span className="text-base font-extrabold" style={{ color: '#1f1f1f' }}>{item.price}</span>
                  {item.originalPrice && <span className="text-xs font-medium text-slate-400 line-through">{item.originalPrice}</span>}
                  {item.originalPrice && PROMO.active && <span className="text-xs font-bold" style={{ color: '#059669' }}>{PROMO.percent}% off</span>}
                </span>
                {item.link ? (
                  <a href={item.link} target="_blank" rel={ETSY_REL}
                    onClick={() => track('etsy_buy_click', { product: item.name, listing: item.link, price: item.price, source: 'grid' })}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white px-4 py-2 rounded-full transition-all hover:-translate-y-0.5 active:translate-y-0.5"
                    style={{ background: item.accent, boxShadow: `0 3px 0 ${item.accent}99` }}>
                    Get it <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg"
                    style={{ background: '#f6f6f6', color: '#999' }}>
                    <Clock className="w-4 h-4" /> Coming soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Creator */}
      <section className="px-4 sm:px-6 py-14 sm:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold rotate-1 bg-white"
              style={{ color: ETSY_ORANGE, border: '2px dashed rgba(241,100,30,0.35)' }}>
              <Sparkle className="w-4 h-4" /> Meet the Creator
            </span>
          </div>
          <div className="grid md:grid-cols-[300px_1fr] gap-8 md:gap-12 items-center">
            <div className="relative mx-auto md:mx-0 group max-w-[280px] md:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-90"
                style={{ background: `linear-gradient(135deg, ${ETSY_ORANGE}, #f59e0b)` }} />
              <img src="/images/etsy/founder-photo.jpg" alt="Hafiz Naveed Uddin — founder and developer of Ibrahim's Shop"
                className="relative w-full rounded-[1.75rem] object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                style={{ aspectRatio: '3 / 4' }} />
              <Sparkle className="hidden sm:block absolute -top-3 -right-3 w-8 h-8" color="#f59e0b" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">Hafiz Naveed Uddin</h2>
              <p className="font-serif italic text-base sm:text-lg mb-4" style={{ color: ETSY_ORANGE }}>
                Agentic AI Developer &amp; Architect · Full-Stack Engineer · Cloud &amp; DevOps Architect · Cybersecurity Specialist · AI Native Cloud Architect · Cloud AI Engineer
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                By trade I build autonomous AI systems, production web apps and cloud infrastructure. Ibrahim&apos;s Shop
                is where that same craft meets something more personal — every tracker, planner and template here is
                designed, coded and shipped by me: the site you&apos;re browsing right now, and the printables themselves.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Think of me as equal parts <strong>digital creator</strong> and <strong>e-commerce specialist</strong> —
                I don&apos;t just list products, I engineer the whole experience around them. No dropshipping, no filler,
                just real files I&apos;d use myself.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Agentic AI (MCP)', 'Full-Stack — Next.js & Python', 'Cloud & DevOps — AWS, GCP, Docker, K8s', 'Cybersecurity — SOC & SIEM'].map(skill => (
                  <span key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md cursor-default"
                    style={{ background: `${ETSY_ORANGE}14`, color: '#b8461a', border: `1px solid ${ETSY_ORANGE}55` }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Watch & Get Motivated */}
      <section className="px-4 sm:px-6 py-14 sm:py-16" style={{ background: '#fff7f2' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold -rotate-1 bg-white"
              style={{ color: ETSY_ORANGE, border: '2px dashed rgba(241,100,30,0.35)' }}>
              <Play className="w-4 h-4" /> Watch &amp; Get Motivated
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-3">
              Why I Built This — In My Own Words
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Two real videos from my own channel on why I built an affordable digital ecosystem instead of another
              expensive subscription — watch, get inspired, then go grab the tracker that fits your life.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { id: 'RicrjqGO2_0', title: 'Stop Spending $1000s — Complete Digital Wellness Ecosystem' },
              { id: 'lGELtZuuQbc', title: 'Stop Wasting $1,000 — Transform Your Life With Affordable Digital Trackers' },
            ].map(v => (
              <div key={v.id} className="rounded-2xl overflow-hidden bg-white shadow-lg border" style={{ borderColor: 'rgba(241,100,30,0.15)' }}>
                <div className="relative w-full" style={{ aspectRatio: '16 / 9' }}>
                  <iframe className="absolute inset-0 w-full h-full" src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                    title={v.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen loading="lazy" />
                </div>
                <p className="p-4 font-semibold text-sm text-slate-800">{v.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="px-4 sm:px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white"
                style={{ color: ETSY_ORANGE, border: '2px dashed rgba(241,100,30,0.35)' }}>❓ Before You Buy</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4">Downloads, Printing &amp; Refunds — Answered</h2>
            </div>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-md transition-shadow">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-slate-900">
                    <span>{f.q}</span>
                    <span className="ml-4 transition-transform duration-300 group-open:rotate-45" style={{ color: ETSY_ORANGE }}>＋</span>
                  </summary>
                  <p className="mt-3 text-slate-600 leading-relaxed text-sm sm:text-base">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="text-center mt-8">
              <a href="#shop" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white transition-all hover:-translate-y-0.5"
                style={{ background: ETSY_ORANGE, boxShadow: '0 4px 0 #b8461a' }}>🛒 Back to the Trackers ↑</a>
            </div>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="relative px-4 sm:px-6 pb-24">
        <div className="relative max-w-3xl mx-auto text-center rounded-3xl p-8 sm:p-10 overflow-hidden"
          style={{ background: 'linear-gradient(135deg,#F1641E,#ff8a4c)' }}>
          <Sparkle className="hidden sm:block absolute top-6 left-8 w-6 h-6 opacity-60" color="#fff" />
          <Sparkle className="hidden sm:block absolute bottom-8 right-10 w-8 h-8 opacity-40" color="#fff" />
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            More trackers dropping <span className="font-serif italic">every week</span>
          </h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            New trackers and printables drop regularly. Follow along and be first to grab them the day they go live.
          </p>
          <a href={ETSY_SHOP} target="_blank" rel={ETSY_REL}
            onClick={() => track('etsy_shop_click', { source: 'bottom' })}
            className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full font-bold transition-all hover:-translate-y-0.5 active:translate-y-0.5"
            style={{ color: ETSY_ORANGE, boxShadow: '0 4px 0 rgba(0,0,0,0.15), 0 8px 16px rgba(0,0,0,0.2)' }}>
            <Store className="w-5 h-5" /> Follow our Etsy shop
          </a>
        </div>
      </section>
      {/* STICKY MOBILE BUY BAR */}
      <div className={`sm:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${showStickyBar ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="mx-3 mb-3 rounded-2xl bg-white shadow-2xl border border-slate-200 flex items-center gap-3 p-2.5 pr-20">
          <div className="flex-1 pl-2 leading-tight">
            <p className="text-[13px] font-bold text-slate-900">
              {PROMO.active ? `🔥 ${PROMO.percent}% OFF · ends ${PROMO.ends}` : 'Instant-download trackers'}
            </p>
            <p className="text-[11px] font-semibold" style={{ color: '#059669' }}>Instant download · print unlimited</p>
          </div>
          <a href="#shop" onClick={() => track('etsy_sticky_click', { source: 'mobile_bar' })}
            className="inline-flex items-center gap-1.5 text-sm font-bold px-5 py-3 rounded-xl whitespace-nowrap text-white"
            style={{ background: ETSY_ORANGE }}>
            Shop Now ↑
          </a>
        </div>
      </div>
    </main>
  )
}
