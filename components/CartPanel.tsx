'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-ink/40 flex justify-end" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Cart" className="animate-drawer h-full w-full max-w-md bg-paper flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-rule">
          <h2 className="text-title">Cart <span className="font-body text-base text-muted">({cartCount})</span></h2>
          <button onClick={onClose} className="w-10 h-10 grid place-items-center rounded-md hover:bg-paper-3" aria-label="Close cart">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="grow grid place-items-center p-8 text-center">
            <div>
              <p className="text-lg">Your cart is empty.</p>
              <Link href="/shop/all" onClick={onClose} className="btn btn-primary mt-6">Browse products</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="grow overflow-y-auto px-6 divide-y divide-rule">
              {cartItems.map((item) => (
                <li key={item.id} className="py-5 flex gap-4">
                  <div className="relative w-20 h-20 shrink-0 rounded-md bg-cotton border border-rule">
                    <Image src={item.image} alt="" fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <div className="grow min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    <p className="text-muted text-[0.92rem]">₹{item.price}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-md border border-rule bg-cotton">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-9 h-9 hover:bg-paper-2" aria-label={`Remove one ${item.name}`}>−</button>
                        <span className="w-8 text-center text-[0.95rem]" aria-live="polite">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-9 h-9 hover:bg-paper-2" aria-label={`Add one ${item.name}`}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-[0.9rem] text-muted hover:text-error underline underline-offset-2">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-rule px-6 py-5 bg-cotton">
              <div className="flex justify-between text-lg font-semibold"><span>Total</span><span>₹{cartTotal.toFixed(2)}</span></div>
              <p className="text-[0.88rem] text-muted mt-1">Delivery included.</p>
              <Link href="/checkout" onClick={onClose} className="btn btn-primary w-full mt-4">Go to checkout</Link>
              <button onClick={onClose} className="btn w-full mt-2 text-ink hover:bg-paper-2">Keep shopping</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
