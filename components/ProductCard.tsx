'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/data/products';

const categoryLabel: Record<Product['category'], string> = {
  stationery: 'Stationery',
  office: 'Office',
  school: 'School',
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <article className="flex flex-col stock overflow-hidden">
      <div className="relative aspect-[4/3] bg-paper">
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-6" />
      </div>
      <div className="flex flex-col grow p-5">
        <p className="text-[0.82rem] text-muted">{categoryLabel[product.category]}</p>
        <h3 className="font-display font-medium text-lg mt-0.5">{product.name}</h3>
        <p className="text-[0.92rem] text-muted mt-1.5 grow">{product.description}</p>
        <div className="flex items-center justify-between mt-5">
          <p className="text-lg font-semibold">₹{product.price}</p>
          <button onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })} className="btn btn-quiet !min-h-10 !px-4 text-[0.9rem]">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
