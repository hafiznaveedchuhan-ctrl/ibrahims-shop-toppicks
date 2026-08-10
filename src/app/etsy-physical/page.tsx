import EtsyPhysicalClient from './EtsyPhysicalClient'

export const metadata = {
  title: 'Etsy Physical Shop — Handmade Pakistani Artisan Products | IBRAHIM’S SHOP',
  description:
    'Shop handmade Pakistani artisan products from Karachi: truck art desk sets, shisha mirror-work cushions, UNESCO Ajrak scarves, and Sindhi Ralli patchwork quilts. FREE worldwide DHL shipping, duties pre-paid, 30-day returns.',
  keywords: [
    'Pakistani handmade products',
    'Ajrak scarf bundle',
    'mirror work cushion covers',
    'Sindhi Ralli quilt',
    'Pakistani truck art',
    'handmade gifts Pakistan',
    'Etsy Pakistan artisan shop',
  ],
  alternates: { canonical: '/etsy-physical' },
  openGraph: {
    title: 'Etsy Physical Shop — Handmade Pakistani Artisan Products',
    description:
      'Truck art, mirror-work cushions, Ajrak scarves & Ralli quilts — handmade in Karachi, shipped worldwide FREE.',
    type: 'website',
  },
}

export default function Page() {
  return <EtsyPhysicalClient />
}
