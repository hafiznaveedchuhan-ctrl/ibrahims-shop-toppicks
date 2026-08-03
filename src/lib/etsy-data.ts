// Etsy showcase catalog — instant-download printables & trackers.
// Products go live on Etsy soon; per-item links are added once each listing is published.
// Strategy: hyper-niche, high-demand + low-competition (see ADR 0008).

export const ETSY_SHOP = 'https://www.etsy.com/shop/Ibrahimtoppicks'

export type EtsyItem = {
  id: number
  name: string
  tagline: string
  description: string
  price: string
  originalPrice?: string  // pre-sale price, shown struck-through when a sale is live on Etsy
  category: 'Health Trackers' | 'Pet Trackers' | 'Finance Trackers' | 'Planners & Journals' | 'Printables & Templates'
  icon: string          // lucide icon name (mapped in EtsyClient)
  accent: string        // hex
  badge?: string
  link?: string         // added when the Etsy listing is live; empty = "Coming soon"
}

export const etsyItems: EtsyItem[] = [
  // ---------- HEALTH TRACKERS (winning: high demand, low competition) ----------
  {
    id: 1, category: 'Health Trackers', icon: 'Pill', accent: '#e11d48', badge: 'Now Live',
    name: 'Migraine & Headache Tracker',
    tagline: 'Finally see what triggers your migraines',
    description: 'A printable migraine diary to log attacks, triggers, foods, sleep, weather, medication and relief — so you (and your doctor) can spot the pattern and take back control.',
    price: '$5.69', originalPrice: '$9.99',
    link: 'https://www.etsy.com/listing/4536555828/migraine-tracker-printable-headache',
  },
  {
    id: 2, category: 'Health Trackers', icon: 'HeartPulse', accent: '#db2777', badge: 'Now Live',
    name: 'PCOS Balance & Symptom Tracker',
    tagline: 'Understand your cycle, insulin & symptoms',
    description: 'An 18-page printable to log symptoms, cycle, blood sugar and labs — with an insulin log and pattern finder most trackers skip. Spot your triggers and walk into every appointment prepared.',
    price: '$5.13', originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4538484692/pcos-symptom-tracker-insulin-cycle',
  },
  {
    id: 3, category: 'Health Trackers', icon: 'Activity', accent: '#0e7490', badge: 'Now Live',
    name: 'Chronic Illness Symptom & Flare Tracker',
    tagline: 'For the days no one else understands',
    description: 'An 18-page printable for pain, fatigue and flares — with a body map, energy/spoons tracker and doctor summary. Bring real, dated data to every appointment.',
    price: '$5.13', originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4538829864/chronic-illness-symptom-tracker-pain',
  },
  {
    id: 4, category: 'Health Trackers', icon: 'Brain', accent: '#7c3aed', badge: 'Now Live',
    name: 'ADHD Command Center',
    tagline: 'A planner + tracker built for your brain',
    description: 'A bold 19-page ADHD Focus Planner + Dopamine & Habit Tracker — daily launch pad, dopamine menu, done list, focus log and overwhelm reset. Built for how ADHD brains actually work.',
    price: '$6.84', originalPrice: '$12.00',
    link: 'https://www.etsy.com/listing/4538837295/adhd-planner-printable-dopamine-habit',
  },
  {
    id: 40, category: 'Health Trackers', icon: 'HeartHandshake', accent: '#ef6f57', badge: 'Now Live',
    name: 'The 30-Day Body Reset',
    tagline: 'Sustainable fat loss for every woman',
    description: 'A kind, no-crash-diet 19-page planner + tracker for women of every age, size and shape. Track the 5 habits that drive fat loss — protein, movement, steps, water and sleep — plus measurements and the wins the scale can’t see. 3 colours × 4 sizes.',
    price: '$5.13', originalPrice: '$9.00',
    link: 'https://www.etsy.com/listing/4539383141/30-day-body-reset-planner-habit-fat-loss',
  },
  {
    id: 41, category: 'Printables & Templates', icon: 'ChefHat', accent: '#b91c1c', badge: 'Now Live',
    name: 'The Authentic Achar Bible',
    tagline: 'Real family pickle recipes, finally written down',
    description: 'A 44-page digital cookbook with 35 traditional Pakistani & Indian achar recipes — from Punjabi Aam ka Achar to Sindhi Shikarpuri — plus the science of pickling, a spice glossary and a full troubleshooting guide. Every recipe in grams/ml and US cups.',
    price: '$7.98', originalPrice: '$14.00',
    link: 'https://www.etsy.com/listing/4540552216/authentic-pakistani-indian-achar-recipes',
  },
  {
    id: 5, category: 'Health Trackers', icon: 'Sparkles', accent: '#0d9488',
    name: 'Recovery & Sobriety Tracker',
    tagline: 'Celebrate every single day',
    description: 'An affirming sobriety & recovery tracker with milestone counter, trigger log, gratitude and journaling — supportive language, works with AA, SMART & personal programs.',
    price: '$8 – $12',
  },
  // ---------- PET TRACKERS (big underserved gap) ----------
  {
    id: 6, category: 'Pet Trackers', icon: 'Dog', accent: '#b45309', badge: 'Rare Find',
    name: 'Senior Dog Health Log',
    tagline: 'Peace of mind for large-breed seniors',
    description: 'A caring health log for senior dogs — vet visits, meds, weight, mobility, appetite and daily notes. Built for the worried pet parent who wants nothing missed.',
    price: '$8 – $12',
  },
  {
    id: 7, category: 'Pet Trackers', icon: 'PawPrint', accent: '#ca8a04',
    name: 'New Puppy Schedule & Tracker',
    tagline: 'Survive the first weeks, calmly',
    description: 'Feeding, potty, training, vaccines and sleep — all in one printable puppy planner made for busy working owners bringing home a new pup.',
    price: '$7 – $10',
  },
  {
    id: 8, category: 'Pet Trackers', icon: 'Cat', accent: '#d97706',
    name: 'Pet Weight & Vet Visit Tracker',
    tagline: 'For cats, dogs & the small ones too',
    description: 'A simple functional tracker for weight, feeding, vet visits and medication — including small pets (guinea pigs, rabbits) that almost no one makes trackers for.',
    price: '$6 – $9',
  },
  // ---------- FINANCE TRACKERS (niche beats generic) ----------
  {
    id: 9, category: 'Finance Trackers', icon: 'Wallet', accent: '#047857',
    name: 'Freelancer Budget & Tax Tracker',
    tagline: 'Made for irregular income',
    description: 'Track freelance income, expenses, set-aside tax and monthly profit — built for freelancers and self-employed creators, not 9-to-5 budgets.',
    price: '$9 – $14',
  },
  {
    id: 10, category: 'Finance Trackers', icon: 'PiggyBank', accent: '#059669',
    name: 'Debt Payoff & Savings Tracker',
    tagline: 'Watch the numbers actually move',
    description: 'Visual debt-payoff and sinking-funds tracker with progress charts that keep you motivated month after month until you are free.',
    price: '$7 – $12',
  },
  // ---------- PLANNERS & JOURNALS ----------
  {
    id: 11, category: 'Planners & Journals', icon: 'CalendarCheck', accent: '#ec4899', badge: 'Best Seller',
    name: '30-Day Fat Loss Planner for Busy Women',
    tagline: 'Lose fat without the gym or starving',
    description: 'A complete 30-day system — workout guide, 7-day meal plan, progress tracker, mindset journal and quick recipes. Built for real life and busy moms.',
    price: '$9 – $15',
  },
  {
    id: 12, category: 'Planners & Journals', icon: 'ClipboardList', accent: '#8b5cf6',
    name: 'Wellness & Self-Care Journal',
    tagline: 'Small habits, real change',
    description: 'A guided printable wellness journal — mood, water, sleep, gratitude and self-care prompts — for anyone building a calmer, healthier routine.',
    price: '$7 – $12',
  },
  // ---------- PRINTABLES & TEMPLATES ----------
  {
    id: 13, category: 'Printables & Templates', icon: 'Palette', accent: '#0ea5e9',
    name: 'Printable Wall Art Sets',
    tagline: 'Instant aesthetic for any room',
    description: 'Curated printable wall-art sets in one cohesive aesthetic (boho, neutral, minimalist) — download, print and transform a space in minutes.',
    price: '$8 – $15',
  },
  {
    id: 14, category: 'Printables & Templates', icon: 'LayoutTemplate', accent: '#6366f1', badge: 'Now Live',
    name: 'Fitness Coach Instagram Templates',
    tagline: 'Post like a pro in minutes, not hours',
    description: '70 editable Canva templates (Sage, Terracotta, Cream) for fitness, personal-training and wellness coaches — feed posts, carousels, stories, client-getters and nutrition content. Works in free Canva, no subscription needed.',
    price: '$13.68', originalPrice: '$24.00',
    link: 'https://www.etsy.com/listing/4546422979/fitness-coach-instagram-templates-canva',
  },
  {
    id: 15, category: 'Printables & Templates', icon: 'PartyPopper', accent: '#f59e0b',
    name: 'Themed Party Printables',
    tagline: 'A whole party in one download',
    description: 'Complete printable party kits by theme — banners, cupcake toppers, tags and signs. Every birthday, baby shower and event is a new buyer.',
    price: '$8 – $15',
  },
  {
    id: 16, category: 'Printables & Templates', icon: 'Sticker', accent: '#14b8a6',
    name: 'Digital Planner Stickers',
    tagline: 'The little touch that sells on repeat',
    description: 'Themed digital & printable planner sticker sheets — cute, functional and endlessly collectible. Low price, high volume, loyal repeat buyers.',
    price: '$4 – $8',
  },
]

export const ETSY_CATEGORIES = [
  'Health Trackers',
  'Pet Trackers',
  'Finance Trackers',
  'Planners & Journals',
  'Printables & Templates',
] as const
