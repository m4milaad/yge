import type { Metadata } from 'next';
import ShopPage from '@/components/ShopPage';
import { getProductsByCategory } from '@/data/products';

export const metadata: Metadata = {
  title: 'School supplies',
  description: 'School supplies in Srinagar: backpacks, notebooks, geometry boxes and art and craft sets from Yuva Global Enterprises.',
  alternates: { canonical: '/shop/school-supplies' },
};

export default function Page() {
  return <ShopPage title="School supplies" intro="School bags, subject notebooks, geometry boxes and craft sets for the school year." current="/shop/school-supplies" products={getProductsByCategory('school')} />;
}
