'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [notice, setNotice] = useState('');
  const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, [k]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setNotice('The two passwords do not match.');
      return;
    }
    setNotice('Online sign-up is not open yet. Contact us and we will set up your business account.');
  };

  return (
    <section className="wrap py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/yge-primary.svg" alt="Yuva Global Enterprises seal" width={120} height={120} className="w-[120px] h-[120px] mx-auto" />
        <h1 className="mt-6 text-3xl text-center">Create an account</h1>
        <form onSubmit={handleSubmit} className="mt-8 stock p-6 md:p-8 space-y-5">
          <div><label htmlFor="fullName" className="label">Full name</label><input id="fullName" required autoComplete="name" value={formData.fullName} onChange={set('fullName')} className="field" /></div>
          <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" required autoComplete="email" value={formData.email} onChange={set('email')} className="field" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label htmlFor="password" className="label">Password</label><input id="password" type="password" required autoComplete="new-password" value={formData.password} onChange={set('password')} className="field" /></div>
            <div><label htmlFor="confirmPassword" className="label">Confirm</label><input id="confirmPassword" type="password" required autoComplete="new-password" value={formData.confirmPassword} onChange={set('confirmPassword')} className="field" /></div>
          </div>
          {notice && <p role="status" className="rounded-md bg-paper-2 px-4 py-3 text-[0.93rem] text-ink">{notice}</p>}
          <button type="submit" className="btn btn-primary w-full">Create account</button>
        </form>
        <p className="mt-6 text-center text-muted">Already have an account? <Link href="/login" className="link">Sign in</Link></p>
      </div>
    </section>
  );
}
