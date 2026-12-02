import type { Metadata } from 'next';
import ShopPage from '@/components/ShopPage';
import { products } from '@/data/products';

export const metadata: Metadata = {
  title: 'All products',
  description: 'Buy stationery, office essentials and school supplies online from Yuva Global Enterprises, Srinagar. Notebooks, pens, art kits, desk organisers and more.',
  alternates: { canonical: '/shop/all' },
};

export default function Page() {
  return <ShopPage title="All products" intro="Stationery, office essentials and school supplies from our Srinagar store. Add items to your cart and pay on delivery or online." current="/shop/all" products={products} />;
}
