'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { companyInfo } from '@/data';

export default function CheckoutPage() {
  const { cartItems, cartTotal } = useCart();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', address: '', city: '', state: '', pincode: '', paymentMethod: 'cod' });
  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFormData({ ...formData, [k]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address) {
      setError('Fill in your name, email, phone and delivery address.');
      return;
    }
    setError('');
    // Online payment is not connected, so the order goes to the shop on WhatsApp for confirmation.
    const lines = [
      'New order from the website',
      ...cartItems.map((i) => `${i.quantity} x ${i.name}: Rs ${i.price * i.quantity}`),
      `Total: Rs ${cartTotal.toFixed(2)}`,
      `Payment: ${formData.paymentMethod === 'cod' ? 'cash on delivery' : 'online (send a UPI link)'}`,
      `Name: ${formData.fullName}`, `Phone: ${formData.phone}`, `Email: ${formData.email}`,
      `Address: ${[formData.address, formData.city, formData.state, formData.pincode].filter(Boolean).join(', ')}`,
    ];
    window.open(`${companyInfo.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  };

  if (cartItems.length === 0) {
    return (
      <section className="wrap py-24 max-w-lg text-center">
        <h1 className="text-display-s mx-auto">Your cart is empty</h1>
        <p className="mt-3 text-muted">Add products from the shop, then come back here to check out.</p>
        <Link href="/shop/all" className="btn btn-primary mt-8">Browse products</Link>
      </section>
    );
  }

  const payment = [
    { value: 'cod', title: 'Cash on delivery', note: 'Pay when your order arrives.' },
    { value: 'online', title: 'Pay by UPI', note: 'We send a UPI payment link when we confirm the order.' },
  ];

  return (
    <section className="wrap py-12 md:py-16">
      <h1 className="text-display-s">Checkout</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem] items-start">
        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-10">
          <fieldset className="space-y-5">
            <legend className="font-display font-medium text-2xl mb-5">Delivery details</legend>
            <div className="grid md:grid-cols-2 gap-5">
              <div><label htmlFor="fullName" className="label">Full name</label><input id="fullName" required autoComplete="name" value={formData.fullName} onChange={set('fullName')} className="field" /></div>
              <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" required autoComplete="email" value={formData.email} onChange={set('email')} className="field" /></div>
            </div>
            <div><label htmlFor="phone" className="label">Phone</label><input id="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={set('phone')} className="field" /></div>
            <div><label htmlFor="address" className="label">Address</label><textarea id="address" required rows={3} autoComplete="street-address" value={formData.address} onChange={set('address')} className="field resize-y" /></div>
            <div className="grid grid-cols-3 gap-5">
              <div><label htmlFor="city" className="label">City</label><input id="city" autoComplete="address-level2" value={formData.city} onChange={set('city')} className="field" /></div>
              <div><label htmlFor="state" className="label">State</label><input id="state" autoComplete="address-level1" value={formData.state} onChange={set('state')} className="field" /></div>
              <div><label htmlFor="pincode" className="label">PIN code</label><input id="pincode" inputMode="numeric" autoComplete="postal-code" value={formData.pincode} onChange={set('pincode')} className="field" /></div>
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display font-medium text-2xl mb-5">Payment</legend>
            <div className="space-y-3">
              {payment.map((p) => (
                <label key={p.value} className={`flex items-start gap-3 rounded-lg p-4 cursor-pointer ${formData.paymentMethod === p.value ? 'stock outline outline-2 outline-ink' : 'groove'}`}>
                  <input type="radio" name="paymentMethod" value={p.value} checked={formData.paymentMethod === p.value} onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })} className="mt-1 accent-ink" />
                  <span><span className="block font-semibold">{p.title}</span><span className="text-[0.92rem] text-muted">{p.note}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
        </form>

        <aside className="sheet lg:sticky lg:top-28">
          <h2 className="text-title px-6 pt-6">Order summary</h2>
          <ul className="px-6 divide-y divide-rule max-h-80 overflow-y-auto">
            {cartItems.map((item) => (
              <li key={item.id} className="py-4 flex gap-4">
                <Image src={item.image} alt="" width={56} height={56} className="w-14 h-14 object-contain rounded bg-paper p-1" />
                <div className="grow min-w-0">
                  <p className="truncate">{item.name}</p>
                  <p className="text-[0.88rem] text-muted">Qty {item.quantity}</p>
                </div>
                <p className="font-semibold">₹{item.price * item.quantity}</p>
              </li>
            ))}
          </ul>
          <dl className="px-6 py-5 border-t border-rule space-y-2 text-[0.95rem]">
            <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>₹{cartTotal.toFixed(2)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>Included</dd></div>
            <div className="flex justify-between pt-3 border-t border-rule text-lg font-semibold"><dt>Total</dt><dd>₹{cartTotal.toFixed(2)}</dd></div>
          </dl>
          <div className="px-6 pb-6">
            {error && <p role="alert" className="mb-3 text-error font-semibold">{error}</p>}
            <button type="submit" form="checkout-form" className="btn btn-primary w-full">Send order on WhatsApp</button>
            <p className="mt-3 text-sm text-muted">We confirm the order and delivery time on WhatsApp. Nothing is charged here.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
