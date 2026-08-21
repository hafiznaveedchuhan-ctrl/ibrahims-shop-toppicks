import EtsyPhysicalClient from './EtsyPhysicalClient'

export const metadata = {
  title: "Etsy Physical Shop — Handmade Pakistani Artisan & Crochet Sets | IBRAHIM'S SHOP",
  description:
    'Shop handmade Pakistani artisan products from Karachi: truck art desk sets, shisha mirror-work cushions, UNESCO Ajrak scarves, Sindhi Ralli quilts, and spider web crochet 3-piece bundles. FREE worldwide shipping, 30-day returns.',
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
    title: "Etsy Physical Shop — Handmade Pakistani Artisan & Crochet Sets",
    description:
      'Truck art, mirror-work cushions, Ajrak scarves, Ralli quilts & Spider Web Crochet sets — handmade in Karachi, shipped worldwide FREE.',
    type: 'website',
  },
}

export default function Page() {
  return <EtsyPhysicalClient />
}
