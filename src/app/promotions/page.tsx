import PromotionsClient from './PromotionsClient'

export const metadata = {
  title: 'June Promotions — Limited-Time AliExpress Deals | IBRAHIM’S SHOP',
  description: 'This month’s best AliExpress promotions hand-picked by IBRAHIM’S SHOP. Limited-time deals on top-rated products — check live prices and coupons on AliExpress.',
  alternates: { canonical: '/promotions' },
}

export default function Page() {
  return <PromotionsClient />
}
