// Compact list of the 4 Gumroad digital products for the homepage "Digital Systems" section
// (FR-018). Prices ARE shown here — Gumroad products are the project's OWN goods and are the
// documented exception to the no-price rule (Constitution Principle I applies to AliExpress only).
// NOTE: the full catalog (with story/includes copy) still lives in DigitalStoreClient.tsx.

export type DigitalProduct = {
  name: string
  shortName: string
  emoji: string
  badge: string
  tagline: string
  price: number
  originalPrice: number
  link: string
  accent: string
}

export const digitalProducts: DigitalProduct[] = [
  {
    name: 'Pinterest to Profit System', shortName: 'Pinterest to Profit', emoji: '📌',
    badge: '🔥 #1 Best Seller', tagline: 'Turn Pinterest into your personal ATM',
    price: 47, originalPrice: 97, accent: '#ef4444',
    link: 'https://naveedster65.gumroad.com/l/dcmqsv',
  },
  {
    name: 'AI Solopreneur Toolkit 2026', shortName: 'AI Solopreneur Toolkit', emoji: '🤖',
    badge: '⚡ Top Rated 2026', tagline: 'Same income, half the hours',
    price: 37, originalPrice: 77, accent: '#7c3aed',
    link: 'https://naveedster65.gumroad.com/l/ruzolg',
  },
  {
    name: 'AI Automation Playbook 2026', shortName: 'AI Automation Playbook', emoji: '⚙️',
    badge: '📋 Complete System', tagline: 'Put your busywork on autopilot',
    price: 35, originalPrice: 67, accent: '#0ea5e9',
    link: 'https://naveedster65.gumroad.com/l/hlzlnf',
  },
  {
    name: '30-Day Fat Loss System for Busy Women', shortName: '30-Day Fat Loss System', emoji: '💗',
    badge: '💗 Women’s #1 Choice', tagline: 'A plan that actually fits real life',
    price: 47, originalPrice: 97, accent: '#ec4899',
    link: 'https://naveedster65.gumroad.com/l/ufumk',
  },
]
