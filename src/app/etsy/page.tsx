import EtsyClient from './EtsyClient'

const ETSY_DIGITAL_FAQS = [
  {
    q: 'How do I get my files, and will I land on the right product?',
    a: 'Tap any “Buy on Etsy” button and you go straight to that exact listing on Etsy — never a generic shop page. After secure Etsy checkout the files are yours instantly: available right away in your Etsy account under Purchases and by email. Nothing is shipped.',
  },
  {
    q: 'Is the 35% discount real, and when does it end?',
    a: 'Yes — it is a genuine shop-wide 35% sale running live on our Etsy shop for a limited time (ends September 27). The discounted price you see here is exactly what you pay at Etsy checkout; the crossed-out figure is the normal price.',
  },
  {
    q: 'What format are they, and can I print at home?',
    a: 'The trackers and planners are print-ready PDFs — print them unlimited times at home or a print shop, or use them digitally on a tablet. The Fitness Coach set is editable Canva templates that work in a free Canva account.',
  },
  {
    q: 'Will they work on my device?',
    a: 'Yes — open and use them on a phone, tablet or laptop, or print them. No app or subscription is required for the PDFs; the Canva templates open in a free Canva account.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Because these are instant digital downloads, Etsy generally does not accept returns on them. But if anything is wrong with a file, message me through Etsy and I will fix it or make it right.',
  },
]

const OG_DESC =
  'Instant-download digital printables & trackers from IBRAHIM’S SHOP on Etsy — NOW 35% OFF: migraine, PCOS, ADHD, chronic-illness trackers, the 30-Day Body Reset planner and Fitness Coach Instagram templates. Made once, yours forever.'

export const metadata = {
  metadataBase: new URL('https://ibrahimtoppicks.com'),
  title: 'Etsy Digital Shop — Printables & Trackers | IBRAHIM’S SHOP',
  description: OG_DESC,
  keywords: [
    'migraine tracker printable',
    'PCOS symptom tracker',
    'ADHD planner printable',
    'chronic illness tracker',
    '30 day body reset planner',
    'fitness coach Instagram templates',
    'Canva templates',
    'instant download printables',
    'Etsy digital planner',
  ],
  alternates: { canonical: '/etsy' },
  openGraph: {
    title: 'Etsy Digital Shop — Printables & Trackers (Now 35% Off)',
    description: OG_DESC,
    url: '/etsy',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Etsy Digital Shop — Printables & Trackers (Now 35% Off)',
    description: OG_DESC,
  },
}

export default function Page() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ETSY_DIGITAL_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <EtsyClient faqs={ETSY_DIGITAL_FAQS} />
    </>
  )
}
