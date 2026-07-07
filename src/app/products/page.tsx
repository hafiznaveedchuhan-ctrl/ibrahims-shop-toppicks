import ProductsClient from './ProductsClient'

export const metadata = {
  title: 'All Products — Top-Rated AliExpress Picks | IBRAHIM’S SHOP',
  description: 'Browse every hand-picked AliExpress product: skincare LED masks, EMS rollers, home gadgets, jewelry and more — all highly rated on AliExpress with free worldwide shipping.',
  alternates: { canonical: '/products' },
}

export default function Page() {
  return <ProductsClient />
}
