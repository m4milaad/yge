import type { Metadata } from 'next';
import ShopPage from '@/components/ShopPage';
import { getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'Stationery',
  description: 'Notebooks, pens, colour pencils and art kits from Yuva Global Enterprises, Srinagar. Order online or ask about bulk rates.',
  alternates: { canonical: '/shop/stationery' },
};

export default function Page() {
  return <ShopPage title="Stationery" intro="Notebooks, pens, colour pencils and art supplies for work, study and drawing." current="/shop/stationery" products={getProductsByCategory('stationery')} />;
}
