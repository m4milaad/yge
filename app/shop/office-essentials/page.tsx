import type { Metadata } from 'next';
import ShopPage from '@/components/ShopPage';
import { getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'Office essentials',
  description: 'Office supplies in Srinagar: desk organisers, sticky notes, file folders, whiteboard markers and office bundles from Yuva Global Enterprises.',
  alternates: { canonical: '/shop/office-essentials' },
};

export default function Page() {
  return <ShopPage title="Office essentials" intro="Desk organisers, sticky notes, files, whiteboard markers and starter bundles for a new desk." current="/shop/office-essentials" products={getProductsByCategory('office')} />;
}
