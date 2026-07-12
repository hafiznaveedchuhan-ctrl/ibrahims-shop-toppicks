// Feature 003 — Shopify Studio: content for the /shopify-studio services page.
//
// These are the owner's OWN services (Shopify store building), NOT AliExpress affiliate products.
// Prices ARE shown here — this is the documented exception to the no-price rule, exactly like the
// Gumroad digital store (Constitution Principle I applies to AliExpress products only). External
// contact links are NOT affiliate links, so they use rel="noopener noreferrer" (no sponsored/nofollow).
//
// Single source of truth for the page (content-as-typed-config). Pages are pure views.

export const STUDIO = {
  brand: 'Ibrahim Digital Solutions',
  person: 'Hafiz Naveed',
  tagline: 'I Build Shopify Stores That Sell — Powered by AI',
  location: 'Karachi, Pakistan',
  serving: 'US · UK · Canada · UAE · Worldwide',
  blurb:
    'Full-stack Shopify developer & Official Shopify Partner. COD setup, headless Next.js builds, WooCommerce migrations, and Claude-powered AI features. Fast delivery, real results.',
  // The owner's original standalone Shopify-services site (external). Linked from the studio page
  // + home/contact/blog/about. NOTE: this deployment currently has Vercel deployment protection
  // (public visitors get a login wall). Disable protection or swap for a public production URL.
  liveSite: 'https://portfolio-nine-beta-ak73t7yopq.vercel.app',
}

export const STUDIO_CONTACT = {
  // Dedicated WhatsApp deep-link with a store-build intent message.
  whatsapp:
    "https://wa.me/923002385209?text=Hi%20Naveed!%20I'd%20like%20to%20discuss%20building%20a%20Shopify%20store.",
  email: 'hafiznaveedchuhan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hafiznaveeduddin',
  upwork: 'https://www.upwork.com/freelancers/hafiznaveed',
  fiverr: 'http://www.fiverr.com/s/qDEV065',
}

// Capability-based stats only (Constitution II: no unbacked performance metrics / fabricated proof).
export const STUDIO_STATS: { label: string; value: string }[] = [
  { value: 'Official', label: 'Shopify Partner' },
  { value: '6', label: 'Build Services' },
  { value: 'AI', label: 'Powered Builds' },
  { value: 'Global', label: 'Markets Served' },
]

export type Service = {
  name: string
  icon: string // lucide-react icon name used in the client
  tagline: string
  description: string
  features: string[]
  priceFrom: number
  eta: string
  accent: string
  badge?: string
}

export const services: Service[] = [
  {
    name: 'Shopify Store Setup',
    icon: 'Store',
    tagline: 'Launch-ready in days',
    description:
      'A complete Shopify store built from scratch with a conversion-optimized theme, product pages, and payment setup.',
    features: ['Free Dawn/Refresh theme', 'Up to 20 products configured', 'Pakistan COD setup', 'Mobile-responsive design'],
    priceFrom: 199,
    eta: '~7 days',
    accent: '#7c3aed',
  },
  {
    name: 'COD / Dropshipping Store',
    icon: 'Truck',
    tagline: 'Pakistan-ready',
    description:
      'Shopify store with a Cash-on-Delivery workflow and AliExpress / CJ Dropshipping supplier automation.',
    features: ['COD payment + local courier integration', 'AliExpress or CJ Dropshipping automation', 'Automated order fulfillment', 'Product import & bulk listing'],
    priceFrom: 299,
    eta: '~10 days',
    accent: '#e11d48',
    badge: 'Pakistan Ready',
  },
  {
    name: 'WooCommerce → Shopify Migration',
    icon: 'ArrowLeftRight',
    tagline: 'Zero downtime',
    description:
      'Zero-downtime migration from WooCommerce to Shopify, preserving products, customers, order history, and SEO URLs.',
    features: ['Products, variants & images migrated', 'Customer data & order history preserved', 'SEO URL redirects set up', 'Meta tags & descriptions carried over'],
    priceFrom: 399,
    eta: '~10 days',
    accent: '#0ea5e9',
  },
  {
    name: 'Theme Customization',
    icon: 'Palette',
    tagline: 'Pixel-perfect',
    description:
      'Custom Liquid sections, UI tweaks, and pixel-perfect design changes on any Shopify theme — free or premium.',
    features: ['Custom Liquid section development', 'Homepage & landing page design', 'Mobile-responsive adjustments', 'Speed & performance optimization'],
    priceFrom: 149,
    eta: '~5 days',
    accent: '#f59e0b',
  },
  {
    name: 'Headless (Next.js / Hydrogen)',
    icon: 'Zap',
    tagline: 'Blazing fast',
    description:
      'A blazing-fast headless Shopify storefront built with Next.js or Shopify Hydrogen for maximum performance and SEO.',
    features: ['Next.js or Hydrogen frontend', 'Shopify Storefront API integration', 'Custom UI design', 'Core Web Vitals optimized'],
    priceFrom: 999,
    eta: '~21 days',
    accent: '#10b981',
    badge: 'Premium',
  },
  {
    name: 'AI-Powered Store',
    icon: 'Sparkles',
    tagline: 'Claude-integrated',
    description:
      'Claude AI integrated into your Shopify store — smart product recommendations, AI chat support, and automated workflows.',
    features: ['Claude API chat widget', 'AI product recommendations', 'Smart search & filtering', 'Automated FAQ responses'],
    priceFrom: 799,
    eta: '~14 days',
    accent: '#8b5cf6',
    badge: 'NEW ✦',
  },
]

export type PortfolioItem = {
  name: string
  blurb: string
  tags: string[]
  category: 'dropshipping' | 'headless' | 'migration' | 'theme'
  image: string
  accent: string
}

// Demo/example builds — real client projects will be added post-launch (honest labelling).
export const portfolio: PortfolioItem[] = [
  {
    name: 'FashionPK Dropshipping Store',
    blurb: 'Pakistan-focused fashion dropshipping store with COD and AliExpress automation.',
    tags: ['Liquid', 'Dawn', 'COD', 'AliExpress'],
    category: 'dropshipping',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80',
    accent: '#e11d48',
  },
  {
    name: 'TechGear Headless Store',
    blurb: 'Blazing-fast electronics storefront built with Next.js and the Shopify Storefront API.',
    tags: ['Next.js', 'Hydrogen', 'TypeScript', 'Tailwind'],
    category: 'headless',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&q=80',
    accent: '#0ea5e9',
  },
  {
    name: 'HomeDecor WooCommerce Migration',
    blurb: 'Zero-downtime migration preserving 500+ products, SEO rankings, and order history.',
    tags: ['Migration', 'SEO', 'Shopify'],
    category: 'migration',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=900&q=80',
    accent: '#f59e0b',
  },
  {
    name: 'GlowBeauty Custom Theme',
    blurb: 'Premium cosmetics brand with custom Liquid sections and AI-powered product chat.',
    tags: ['Custom', 'Impulse', 'AI Chat'],
    category: 'theme',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=80',
    accent: '#8b5cf6',
  },
]

export type WhyMe = { title: string; desc: string; icon: string }

export const whyMe: WhyMe[] = [
  { title: 'Official Shopify Partner', desc: 'Verified partner status — your store is built by someone Shopify trusts.', icon: 'BadgeCheck' },
  { title: 'Full-Stack Capability', desc: 'Liquid, Next.js, APIs, Shopify Functions — no feature is out of scope.', icon: 'Layers' },
  { title: 'Agentic AI Specialist', desc: 'AI product recommendations, smart search, and Claude-powered chat integrated natively.', icon: 'Bot' },
  { title: 'Pakistan + International', desc: 'COD, EasyPaisa, JazzCash for PK clients. Stripe / PayPal for US/UK/CA/UAE.', icon: 'Globe' },
]

export type PricingTier = {
  name: string
  price: string
  summary: string
  features: string[]
  popular?: boolean
  accent: string
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Starter',
    price: '$199',
    summary: '7 days · 1 revision · Email only',
    accent: '#7c3aed',
    features: [
      'Free Shopify theme (Dawn / Refresh)',
      'Up to 20 products configured',
      'Pakistan COD setup',
      'Mobile-responsive design',
      'Basic SEO configuration',
      '1 revision round · 7-day delivery',
    ],
  },
  {
    name: 'Standard',
    price: '$499',
    summary: '10 days · 3 revisions · 1 month post-launch',
    popular: true,
    accent: '#e11d48',
    features: [
      'Custom or premium theme ($180 value)',
      'Up to 100 products + collections',
      'COD + dropshipping automation',
      '3 custom Liquid sections',
      'Stripe / PayPal / local gateways',
      'Facebook & Google Pixel',
      '1 month post-launch support',
    ],
  },
  {
    name: 'Premium',
    price: '$999+',
    summary: '14–21 days · 5 revisions · 30 days priority',
    accent: '#f59e0b',
    features: [
      'Headless (Next.js) or full custom theme',
      'WooCommerce → Shopify migration',
      'AI-powered features (Claude API)',
      'Multi-currency / multi-language',
      'Advanced analytics setup',
      'Unlimited products',
      '30-day priority support',
    ],
  },
]

export type ProcessStep = { step: number; title: string; desc: string }

export const processSteps: ProcessStep[] = [
  { step: 1, title: 'Brief', desc: 'Share your idea, target market, and budget — takes 5 minutes via the form or chat.' },
  { step: 2, title: 'Spec', desc: 'I produce a detailed project spec with timeline, tech stack, and deliverables. Zero surprises.' },
  { step: 3, title: 'Build', desc: 'Development begins with checkpoint updates. You are always in the loop — no radio silence.' },
  { step: 4, title: 'Review', desc: 'You get a private staging link. We iterate until every pixel is right. Revisions included.' },
  { step: 5, title: 'Launch', desc: 'Live deployment with DNS setup, payment configuration, and a post-launch support window.' },
]
