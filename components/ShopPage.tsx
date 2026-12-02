import Link from 'next/link';
import ProductCard from './ProductCard';
import type { Product } from '@/data/products';

const tabs = [
  { label: 'All', href: '/shop/all' },
  { label: 'Stationery', href: '/shop/stationery' },
  { label: 'Office essentials', href: '/shop/office-essentials' },
  { label: 'School supplies', href: '/shop/school-supplies' },
];

// Shared shell for the four shop pages. Category tabs are plain links so each category has its own URL.
export default function ShopPage({ title, intro, current, products }: { title: string; intro: string; current: string; products: Product[] }) {
  return (
    <>
      <section className="wrap pt-12 pb-8 md:pt-16">
        <h1 className="text-display-s">{title}</h1>
        <p className="mt-4 text-lg text-muted max-w-[38rem]">{intro}</p>
        <nav aria-label="Shop categories" className="groove mt-8 inline-flex max-w-full overflow-x-auto gap-1 p-1.5">
          {tabs.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              aria-current={t.href === current ? 'page' : undefined}
              className="tab"
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </section>

      <section className="wrap pb-16">
        <p className="text-[0.92rem] text-muted mb-5">{products.length} products</p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="desk">
        <div className="wrap py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2>Buying for an office or school?</h2>
            <p className="mt-2 text-muted">We supply stationery in bulk at lower rates, and government buyers can order through GeM.</p>
          </div>
          <Link href="/services/general-order-supplies" className="btn btn-quiet shrink-0">Bulk orders</Link>
        </div>
      </section>
    </>
  );
}
