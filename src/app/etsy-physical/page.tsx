import EtsyPhysicalClient from './EtsyPhysicalClient'

// Single source of truth for the FAQ — rendered visibly by the client AND
// emitted as FAQPage JSON-LD below for rich results.
const ETSY_PHYSICAL_FAQS = [
  {
    q: 'How do I actually buy — and will I land on the right product?',
    a: 'Tap any product card or "Buy on Etsy" button and you go straight to that exact listing on Etsy — never a generic shop page. Checkout is handled securely by Etsy, with Etsy Purchase Protection on every order.',
  },
  {
    q: 'Is the 35% discount real, and when does it end?',
    a: 'Yes — it is a genuine, shop-wide 35% launch promotion running live on our Etsy shop for a limited time (sale ends September 27). The discounted price you see here is the exact price you pay at Etsy checkout; the crossed-out figure is the normal price.',
  },
  {
    q: 'How long does shipping take, and how much is it?',
    a: 'Shipping is FREE worldwide via DHL Express. Because each item is handmade, allow a short make time, then DHL typically delivers in about 5–10 business days to the USA, UK, Canada, Australia and New Zealand.',
  },
  {
    q: 'Will I pay customs or import duties?',
    a: 'No. All import duties and taxes are pre-paid and already included in the price you see. There is no surprise bill at your door.',
  },
  {
    q: 'Can I return it if it is not right?',
    a: 'Yes — every order is covered by a 30-day return policy through Etsy. If something is not right, you are protected.',
  },
  {
    q: 'Are these genuinely handmade?',
    a: 'Yes. Every piece is made by family artisans in Karachi, Pakistan — truck art painting, shisha mirror-work embroidery, Ajrak block printing and Ralli quilting. Because they are handmade, small natural variations make each piece one-of-a-kind.',
  },
  {
    q: 'Do they arrive ready to gift?',
    a: 'Yes — items arrive gift-boxed and ready to give, so there is no extra wrapping needed.',
  },
]

export const metadata = {
  metadataBase: new URL('https://ibrahimtoppicks.com'),
  title: "Etsy Physical Shop — Handmade Pakistani Artisan & Crochet Sets | IBRAHIM'S SHOP",
  description:
    'Handmade Pakistani artisan products from Karachi — NOW 35% OFF: truck art desk sets, shisha mirror-work cushions, UNESCO Ajrak scarves, Sindhi Ralli quilts, and spider web crochet 3-piece bundles. FREE worldwide DHL shipping, duties pre-paid, 30-day returns.',
  keywords: [
    'Pakistani handmade products',
    'Ajrak scarf bundle',
    'mirror work cushion covers',
    'Sindhi Ralli quilt',
    'Pakistani truck art',
    'handmade gifts Pakistan',
    'Etsy Pakistan artisan shop',
    'spider web crochet top',
    'handmade crochet set',
    'gothic crochet outfit',
    'halloween crochet top',
    'crochet 3 piece bundle',
  ],
  alternates: { canonical: '/etsy-physical' },
  openGraph: {
    title: 'Handmade Pakistani Artisan Products — Truck Art, Ajrak, Ralli & Crochet',
    description:
      'Truck art, mirror-work cushions, UNESCO Ajrak scarves, Ralli quilts & spider-web crochet sets — handmade in Karachi, now 35% off, shipped worldwide FREE via DHL. Duties pre-paid · 30-day returns.',
    url: '/etsy-physical',
    type: 'website',
    images: [{ url: '/presentations/preview-truck-art.png', width: 1200, height: 630, alt: 'Handmade Pakistani artisan products' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Handmade Pakistani Artisan Products — Handmade in Karachi',
    description:
      'Truck art, mirror-work cushions, UNESCO Ajrak scarves, Ralli quilts & spider-web crochet sets — handmade in Karachi, now 35% off, shipped worldwide FREE via DHL. Duties pre-paid · 30-day returns.',
    images: ['/presentations/preview-truck-art.png'],
  },
}

export default function Page() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ETSY_PHYSICAL_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <EtsyPhysicalClient faqs={ETSY_PHYSICAL_FAQS} />
    </>
  )
}
