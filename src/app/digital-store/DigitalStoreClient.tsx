'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Star, Shield, Zap, Download, ArrowRight, Check, Sparkles, Trophy, Users, Clock, Heart, TrendingUp, Lock, Gift, BookOpen } from 'lucide-react'

type Product = {
  id: number; emoji: string; badge: string; name: string; shortName: string
  tagline: string; hook: string; description: string; price: number; originalPrice: number
  target: string; link: string; image: string; includes: string[]
  accent: string; accentLight: string; gradient: string; glow: string
  blogSlug: string
  story?: string; rating?: number; reviews?: number; sold?: string; urgency?: string; isNew?: boolean
}

const products: Product[] = [
  {
    id: 6,
    emoji: '💪',
    badge: '✨ New Launch',
    name: 'Fitness Coach Instagram Templates',
    shortName: 'Fitness Coach Templates',
    tagline: 'Turn Your Instagram Into a Client Magnet — Without Hiring a Designer',
    hook: 'A cohesive, premium feed is the fastest way to make strangers trust you enough to book a call.',
    description: '70 editable Canva templates built specifically for fitness, personal training and wellness coaches — feed posts, carousels, stories and client-getters. Works entirely in free Canva, no paid subscription needed. Change text, photos, colours and fonts in seconds.',
    price: 13.68, originalPrice: 24,
    target: 'Fitness coaches, personal trainers, wellness coaches — worldwide',
    link: 'https://naveedster65.gumroad.com/l/fitness-coach-instagram-templates',
    image: '/images/etsy/fitness-hero.jpg',
    blogSlug: 'fitness-coach-instagram-templates',
    includes: [
      '70 editable Canva templates — feed posts, carousels & stories',
      'Works in FREE Canva — no paid subscription needed',
      'Fully editable text, photos, colours & fonts in seconds',
      'Client-getter templates designed to book more calls',
      'Cohesive, premium look that makes your profile stand out',
      'Designed for the 2026 Instagram aesthetic',
    ],
    accent: '#6366F1', accentLight: '#EEF2FF',
    gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
    glow: 'rgba(99,102,241,0.3)',
    isNew: true,
  },
  {
    id: 7,
    emoji: '🥭',
    badge: '✨ New Launch',
    name: 'The Ultimate Achar Bible',
    shortName: 'Achar Bible',
    tagline: '35 Authentic Pakistani & Indian Achar Recipes in One Digital Cookbook',
    hook: 'Every family has that one jar passed down without a written recipe — this book writes it down, properly and forever.',
    description: 'The complete digital cookbook of 35 traditional Pakistani & Indian achar recipes — mango, lemon, mixed, chilli & garlic pickles the traditional way, plus instant 15-minute achar and the real science of pickling. Instant PDF download, print or read on any device.',
    price: 7.98, originalPrice: 14,
    target: 'Home cooks who love authentic South Asian recipes — worldwide',
    link: 'https://naveedster65.gumroad.com/l/achar-bible-guide',
    image: '/images/etsy/achar-hero.jpg',
    blogSlug: 'authentic-achar-bible-recipes',
    includes: [
      '35 traditional Pakistani & Indian achar recipes',
      'Mango, lemon, mixed, chilli & garlic pickles',
      'Instant 15-Minute Achar — no sun, no waiting',
      'The real science of pickling explained simply',
      'Regional favourites — Shikarpuri, Pachranga & more',
      'Instant digital download — print or read anywhere',
    ],
    accent: '#B91C1C', accentLight: '#FEE2E2',
    gradient: 'linear-gradient(135deg, #b91c1c, #991b1b)',
    glow: 'rgba(185,28,28,0.3)',
    isNew: true,
  },
  {
    id: 8,
    emoji: '⚡',
    badge: "✨ New Launch",
    name: 'ADHD Command Center',
    shortName: 'ADHD Command Center',
    tagline: 'A Printable Life Planner Built for How ADHD Brains Actually Work',
    hook: 'No shame, no rigid systems — just a Daily Launch Pad, a Dopamine Menu, and a DONE list that finally makes sense.',
    description: 'A 19-page printable ADHD Focus Planner + Dopamine & Habit Tracker — Daily Launch Pad, Dopamine Menu, DONE list, habit streaks and an Overwhelm Reset. Built for executive-function and neurodivergent productivity, not another planner that gets abandoned by week two.',
    price: 6.84, originalPrice: 12,
    target: 'Adults & students with ADHD, neurodivergent planners — worldwide',
    link: 'https://naveedster65.gumroad.com/l/adhd-command-center',
    image: '/images/etsy/adhd-hero.jpg',
    blogSlug: 'adhd-planner-printable',
    includes: [
      'Daily Launch Pad — plan your whole day in 60 seconds',
      'Dopamine Menu — quick wins when motivation is gone',
      'The DONE List — stop to-do lists, start a done list',
      'Habit streaks & reward bank tracker',
      'Overwhelm Reset page for the hard days',
      '19 pages, instant digital download',
    ],
    accent: '#F59E0B', accentLight: '#FEF3C7',
    gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    glow: 'rgba(245,158,11,0.3)',
    isNew: true,
  },
  {
    id: 1,
    emoji: '📌',
    badge: '🔥 #1 Best Seller',
    name: 'Pinterest to Profit System',
    shortName: 'Pinterest to Profit',
    tagline: 'Turn Pinterest Into Your Personal ATM — Starting This Week',
    story: 'Emma from Manchester was a stay-at-home mom who tried Etsy (zero sales), Instagram (12 followers), and blogs (zero readers). After 30 days with this system — 8 sales, $376 earned. From her kitchen table.',
    hook: 'You are ONE system away from your first $300 month on Pinterest.',
    description: "You've seen people making $300–$2,500/month selling digital products on Pinterest. They're not luckier than you. They just have a system. This IS that system — every step mapped out, every tool included, every pin template designed.",
    price: 47, originalPrice: 97, rating: 4.9, reviews: 1200, sold: '1,200+',
    target: 'Entrepreneurs, stay-at-home moms, content creators — USA & UK',
    link: 'https://naveedster65.gumroad.com/l/dcmqsv',
    image: '/images/DIGITAL-P2P-COVER.jpg',
    blogSlug: 'pinterest-to-profit-system',
    includes: [
      'Welcome Guide + Complete 48-hour Quick Start',
      'Niche Research Checklist (find your buyers in 60 min)',
      '30-Day Step-by-Step Roadmap (daily actions mapped)',
      '150+ AI Prompts — every pin title & description written',
      '50 Professional Canva Pin Templates',
      'Complete Gumroad Store Setup Guide',
    ],
    accent: '#EF4444', accentLight: '#FEE2E2',
    gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
    glow: 'rgba(239,68,68,0.3)',
    urgency: 'Last 72 hours at this price',
  },
  {
    id: 2,
    emoji: '🤖',
    badge: '⚡ Top Rated 2026',
    name: 'AI Solopreneur Toolkit 2026',
    shortName: 'AI Solopreneur Toolkit',
    tagline: 'Stop Working 60-Hour Weeks. Same Income. Half the Hours.',
    story: "James in London was billing $3,000/month working 60 hours a week with 8 clients — burning out fast. After 30 days with this toolkit: same income, 28-hour work week. His wife said: 'You seem like yourself again.'",
    hook: 'Every hour you spend doing manual tasks is an hour someone using AI is winning clients.',
    description: '300+ engineered AI prompts for every task in your business — copy, paste, done. Email sequences that run while you sleep. Content that writes itself. Clients who pay more because your work looks 10x better.',
    price: 37, originalPrice: 77, rating: 4.8, reviews: 890, sold: '890+',
    target: 'Freelancers, solopreneurs, content creators — USA, UK & Europe',
    link: 'https://naveedster65.gumroad.com/l/ruzolg',
    image: '/images/DIGITAL-AI-TOOLKIT.jpg',
    blogSlug: 'ai-solopreneur-toolkit',
    includes: [
      '300+ AI Prompts organized by every business task category',
      'Complete Notion Business Dashboard (replace 5 apps with 1)',
      '90-Day Content Calendar (plan 3 months in 30 minutes)',
      '10 Complete Email Sequences (set once, runs forever)',
      '300+ Social Media Captions for 5 platforms',
      '48-Hour Quick Start System to see results immediately',
    ],
    accent: '#7C3AED', accentLight: '#F5F3FF',
    gradient: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
    glow: 'rgba(124,58,237,0.3)',
    urgency: '890+ solopreneurs already using this',
  },
  {
    id: 3,
    emoji: '⚙️',
    badge: '📋 Complete System',
    name: 'AI Automation Playbook 2026',
    shortName: 'AI Automation Playbook',
    tagline: 'Save 15+ Hours Per Week in Your Business — Without Any Tech Skills',
    story: "Sarah ran a marketing consultancy in Texas — 55 hours a week, revenue stuck at $4,200/month. Month 1 with this playbook: 18 hours saved. Month 6: revenue at $9,400/month, working 35 hours/week. Investment: $35.",
    hook: 'Two types of business owners exist in 2026. Type A does everything manually. Type B uses AI. Which one wins?',
    description: 'This playbook moves you permanently into Type B. 5 chapters. 25 copy-paste AI prompts. 30-day roadmap. 15 best AI tools. Written for real business owners — not tech people.',
    price: 35, originalPrice: 67, rating: 4.8, reviews: 650, sold: '650+',
    target: 'Small business owners, coaches, consultants — USA, UK & Australia',
    link: 'https://naveedster65.gumroad.com/l/hlzlnf',
    image: '/images/DIGITAL-AI-AUTOMATION.jpg',
    blogSlug: 'ai-automation-playbook',
    includes: [
      '5 Complete Chapters — email, content, workflow, tools & scale',
      '25 Copy-Paste AI Prompt Templates (professional output, first try)',
      '30-Day Implementation Roadmap (daily actions, zero guesswork)',
      '15 Best AI Tools Reference Sheet (2026 edition)',
      'FAQ — 15 Questions Answered Honestly',
      '30-Day Money-Back Guarantee',
    ],
    accent: '#10B981', accentLight: '#D1FAE5',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    glow: 'rgba(16,185,129,0.3)',
    urgency: 'Save 15+ hours starting this week',
  },
  {
    id: 4,
    emoji: '💗',
    badge: "💗 Women's #1 Choice",
    name: '30-Day Fat Loss System for Busy Women',
    shortName: 'Fat Loss System',
    tagline: 'Lose Fat Without the Gym, Without Starving, Without Giving Up Your Life',
    story: "Sarah — 34, 2 kids, London, full-time job. Hadn't felt comfortable in her body for 3 years. Day 30: down 8 pounds, 1 dress size. 'I feel like myself again. My kids noticed. My husband noticed. I noticed.'",
    hook: 'The diet failed you. The gym routine failed you. The PLAN was wrong — not you.',
    description: "You've tried the 5am gym routines (lasted 2 weeks). The 1,200-calorie diets (lasted 9 days). Here's the truth: it was never your fault. The plans were wrong. This one was built for your REAL life — 10-minute workouts, simple meals, sustainable habits.",
    price: 47, originalPrice: 97, rating: 4.9, reviews: 2100, sold: '2,100+',
    target: 'Women aged 25–45, busy moms — USA & UK',
    link: 'https://naveedster65.gumroad.com/l/ufumk',
    image: '/images/DIGITAL-FAT-LOSS.jpg',
    blogSlug: '30-day-fat-loss-women',
    includes: [
      '30-Day Workout Guide (10-20 min/day, no gym, beginner mods included)',
      '7-Day Meal Plan + Complete Weekly Shopping List',
      'Progress & Measurements Tracker (30-day energy log)',
      'Mindset & Motivation Journal (4 weeks of guided prompts)',
      '25 Quick Healthy Recipes (all under 20 min & 500 cal)',
      '30-Day Money-Back Guarantee',
    ],
    accent: '#EC4899', accentLight: '#FCE7F3',
    gradient: 'linear-gradient(135deg, #ec4899, #db2777)',
    glow: 'rgba(236,72,153,0.3)',
    urgency: '2,100+ women already transformed',
  },
  {
    id: 5,
    emoji: '🧠',
    badge: '✨ New Launch',
    name: 'Migraine & Headache Tracker',
    shortName: 'Migraine Tracker',
    tagline: 'Finally See What Triggers Your Migraines — and Take Back Control',
    hook: "You can’t fix what you can’t see — this is how you finally spot your triggers.",
    description: 'A complete 14-page printable migraine diary to log every attack, uncover your hidden triggers, and walk into your next doctor visit fully prepared. 4 sizes and 3 calming colours included — print unlimited copies, forever.',
    price: 5, originalPrice: 9,
    target: 'Anyone living with migraines or chronic headaches — worldwide',
    link: 'https://naveedster65.gumroad.com/l/gozeg',
    image: '/images/etsy/migraine-hero.jpg',
    blogSlug: 'migraine-tracker-printable',
    includes: [
      'Daily Migraine Log with visual head diagram & 10 headache types',
      'Trigger Pattern Finder — reveal your Top 3 triggers',
      'Weekly, Monthly & full-Year overview pages',
      'Food & Sleep tracker + Medication & Treatment log',
      'Self-Care & Recovery page (affirmations + mood)',
      'Doctor Visit Summary — walk into appointments prepared',
      '4 sizes (US Letter, A4, A5, Half Letter) × 3 colours = 12 PDFs',
    ],
    accent: '#7C3AED', accentLight: '#F5F3FF',
    gradient: 'linear-gradient(135deg, #6d5f9c, #c78fb0)',
    glow: 'rgba(124,58,237,0.3)',
    isNew: true,
  },
]

export default function DigitalStorePage() {
  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f0a1a 0%, #1a0a2e 50%, #0a1628 100%)' }}>

      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-20 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }} />
          <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: 'radial-gradient(circle, #f43f5e, transparent)' }} />
          <div className="absolute bottom-0 left-1/2 w-96 h-64 rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #10b981, transparent)' }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-semibold"
            style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', color: '#a78bfa' }}>
            <Sparkles className="w-4 h-4" />
            8 Instant-Download Digital Products — Worldwide
            <Sparkles className="w-4 h-4" />
          </div>

          <h1 className="font-bold leading-tight mb-6 text-white" style={{ fontSize: 'clamp(38px, 6vw, 72px)', fontFamily: "'Space Grotesk', sans-serif" }}>
            The People Making Money Online<br />
            <span style={{ background: 'linear-gradient(135deg, #f43f5e, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              All Have One Thing in Common.
            </span>
          </h1>

          <p className="text-xl leading-relaxed mx-auto mb-4 max-w-2xl" style={{ color: '#94a3b8' }}>
            They have a <strong style={{ color: '#e2e8f0' }}>system.</strong> Not talent. Not luck. Not connections.<br />
            Just a proven, step-by-step system they follow every single day.
          </p>
          <p className="text-lg mb-10" style={{ color: '#64748b' }}>Instant-download systems &amp; trackers — made once, yours forever.</p>

          <div className="flex flex-wrap justify-center gap-6 mb-4">
            {[
              { icon: <Users className="w-5 h-5" />, val: '5,040+', label: 'Happy Buyers', color: '#7c3aed' },
              { icon: <Star className="w-5 h-5" />, val: '4.9 ★', label: 'Average Rating', color: '#f59e0b' },
              { icon: <Download className="w-5 h-5" />, val: 'Instant', label: 'Digital Download', color: '#10b981' },
              { icon: <Shield className="w-5 h-5" />, val: '30-Day', label: 'Money Back', color: '#f43f5e' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center gap-1 font-bold text-xl text-white mb-1" style={{ color: s.color }}>
                  {s.icon} {s.val}
                </div>
                <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 pb-24 space-y-20">
        {products.map((p, idx) => (
          <ProductCard key={p.id} product={p} reverse={idx % 2 === 1} />
        ))}
      </section>

      {/* GUARANTEE SECTION */}
      <section className="py-20 px-6" style={{ background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🛡️</div>
          <h2 className="font-bold text-3xl text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            30-Day Money-Back Guarantee
          </h2>
          <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
            Every product comes with a 30-day no-questions-asked guarantee. If you don&apos;t love it, email us and get a full refund. Zero risk. Zero drama. We trust our products that much.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {['Instant download', 'No subscriptions', 'Keep forever', '30-day guarantee'].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#a78bfa' }}>
                <Check className="w-4 h-4" /> {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHYSICAL PRODUCTS CTA */}
      <section className="py-16 px-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-slate-400 mb-4 font-outfit">Also looking for physical products?</p>
        <Link href="/products/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #f43f5e)' }}>
          Browse All AliExpress Products <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </main>
  )
}

function ProductCard({ product: p, reverse }: { product: (typeof products)[number], reverse: boolean }) {
  const [imgError, setImgError] = useState(false)
  const discount = Math.round((1 - p.price / p.originalPrice) * 100)

  return (
    <div id={`digital-${p.id}`} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>

      {/* IMAGE SIDE */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl transition-opacity group-hover:opacity-50"
          style={{ background: p.glow }} />

        {/* Image */}
        <div className="relative rounded-3xl overflow-hidden border" style={{ borderColor: `${p.accent}30` }}>
          <img loading="lazy" decoding="async"
            src={imgError ? `https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80` : p.image}
            alt={p.name}
            onError={() => setImgError(true)}
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ aspectRatio: '16/10' }}
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${p.accent}30, transparent)` }} />

          {/* Price badge on image */}
          <div className="absolute top-4 right-4 text-white font-bold rounded-2xl px-4 py-2 text-center shadow-xl"
            style={{ background: p.gradient }}>
            <div className="text-2xl">${p.price}</div>
            <div className="text-xs opacity-70 line-through">${p.originalPrice}</div>
          </div>

          {/* Discount badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-bold"
            style={{ background: 'rgba(0,0,0,0.7)', border: `1px solid ${p.accent}` }}>
            -{discount}% OFF
          </div>
        </div>

        {/* Urgency */}
        {p.urgency && (
          <div className="mt-4 text-center text-sm font-semibold animate-pulse" style={{ color: p.accent }}>
            ⚡ {p.urgency}
          </div>
        )}
        {p.isNew && !p.urgency && (
          <div className="mt-4 text-center text-sm font-semibold" style={{ color: p.accent }}>
            ✨ Just launched — be among the first
          </div>
        )}
      </div>

      {/* CONTENT SIDE */}
      <div>
        {/* Badge */}
        <div className="inline-block px-4 py-1 rounded-full text-sm font-bold mb-4"
          style={{ background: `${p.accent}20`, color: p.accent, border: `1px solid ${p.accent}40` }}>
          {p.badge}
        </div>

        {/* Title */}
        <h2 className="font-bold text-3xl lg:text-4xl leading-tight mb-3 text-white"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {p.emoji} {p.name}
        </h2>

        {/* Tagline */}
        <p className="text-lg font-semibold mb-4" style={{ color: p.accent }}>{p.tagline}</p>

        {/* Hook — emotional */}
        <div className="p-4 rounded-2xl mb-5 border-l-4" style={{ background: `${p.accent}10`, borderColor: p.accent }}>
          <p className="text-base italic" style={{ color: '#e2e8f0' }}>&ldquo;{p.hook}&rdquo;</p>
        </div>

        {/* Story */}
        {p.story && (
        <div className="mb-5 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-4 h-4" style={{ color: p.accent }} />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: p.accent }}>Real Customer Story</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{p.story}</p>
        </div>
        )}

        {/* What's included */}
        <div className="mb-6">
          <p className="font-bold text-sm uppercase tracking-wider mb-3" style={{ color: '#64748b' }}>What&apos;s Included:</p>
          <ul className="space-y-2">
            {p.includes.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#cbd5e1' }}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: `${p.accent}25` }}>
                  <Check className="w-3 h-3" style={{ color: p.accent }} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Rating */}
        {p.rating != null ? (
        <div className="flex items-center gap-3 mb-6">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
          </div>
          <span className="font-bold text-white">{p.rating}</span>
          <span style={{ color: '#64748b' }}>({(p.reviews ?? 0).toLocaleString()} reviews)</span>
          <span className="font-semibold" style={{ color: p.accent }}>• {p.sold} sold</span>
        </div>
        ) : (
        <div className="flex items-center gap-3 mb-6 text-sm font-semibold" style={{ color: p.accent }}>
          <Sparkles className="w-4 h-4" /> New — instant download, print unlimited forever
        </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center gap-4 mb-4">
          <div>
            <span className="font-bold text-4xl text-white">${p.price}</span>
            <span className="text-xl line-through ml-2" style={{ color: '#475569' }}>${p.originalPrice}</span>
          </div>
          <div className="px-3 py-1 rounded-full text-sm font-bold text-white" style={{ background: p.gradient }}>
            Save ${(p.originalPrice - p.price).toFixed(2).replace(/\.00$/, '')}
          </div>
        </div>

        {/* BUY BUTTON */}
        <a href={p.link} target="_blank" rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl text-white font-bold text-xl mb-3 transition-all hover:scale-105 hover:shadow-2xl"
          style={{ background: p.gradient, boxShadow: `0 8px 30px ${p.glow}` }}>
          <Download className="w-6 h-6" />
          GET INSTANT ACCESS — ${p.price}
          <ArrowRight className="w-5 h-5" />
        </a>

        {/* READ THE BLOG */}
        <Link href={`/blog/${p.blogSlug}/`}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-sm mb-3 transition-all hover:-translate-y-0.5"
          style={{ color: p.accent, border: `2px solid ${p.accent}55`, background: `${p.accent}0d` }}>
          <BookOpen className="w-4 h-4" />
          Read the full blog before you buy
        </Link>

        <div className="flex items-center justify-center gap-4 text-xs" style={{ color: '#475569' }}>
          <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Secure checkout</span>
          <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Instant download</span>
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 30-day guarantee</span>
        </div>
      </div>
    </div>
  )
}
