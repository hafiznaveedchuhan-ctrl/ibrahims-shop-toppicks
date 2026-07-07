import PromotionsClient from './PromotionsClient'

export const metadata = {
  title: 'Featured Deals | IBRAHIM’S SHOP',
  description: 'Hand-picked, top-rated AliExpress products by IBRAHIM’S SHOP — verified suppliers, real reviews. Check live prices on AliExpress.',
  alternates: { canonical: '/promotions' },
}

export default function Page() {
  return <PromotionsClient />
}
