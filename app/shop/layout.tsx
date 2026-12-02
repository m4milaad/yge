import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop Stationery, Office and School Supplies Online',
  description:
    'Buy notebooks, pens, art supplies, desk organisers, geometry boxes and school bags from Yuva Global Enterprises in Srinagar. Bulk rates for offices and schools.',
  alternates: { canonical: '/shop/all' },
  openGraph: {
    title: 'Shop | Yuva Global Enterprises, Srinagar',
    description: 'Stationery, office essentials and school supplies from a Srinagar supplier.',
    url: '/shop/all',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
