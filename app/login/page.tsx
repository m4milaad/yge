'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setNotice('Enter your email and password.');
      return;
    }
    setNotice('We could not find an account with those details. Check them, or contact us to set up an account.');
  };

  return (
    <section className="wrap py-16 md:py-24 flex justify-center">
      <div className="w-full max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/yge-primary.svg" alt="Yuva Global Enterprises seal" width={120} height={120} className="w-[120px] h-[120px] mx-auto" />
        <h1 className="mt-6 text-3xl text-center">Sign in</h1>
        <p className="mt-2 text-center text-muted">For business clients with an account.</p>
        <form onSubmit={handleSubmit} className="mt-8 stock p-6 md:p-8 space-y-5">
          <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></div>
          <div>
            <div className="flex justify-between items-baseline">
              <label htmlFor="password" className="label">Password</label>
              <button type="button" onClick={() => setNotice('To reset your password, email YuvaGEntp@gmail.com or call +91 97963 33322.')} className="text-[0.88rem] link">Forgot password?</button>
            </div>
            <input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
          </div>
          {notice && <p role="status" className="rounded-md bg-paper-2 px-4 py-3 text-[0.93rem] text-ink">{notice}</p>}
          <button type="submit" className="btn btn-primary w-full">Sign in</button>
        </form>
        <Link href="/admin/login" className="link mt-4 inline-block">Admin sign in</Link>
        <p className="mt-6 text-center text-muted">New here? <Link href="/signup" className="link">Create an account</Link></p>
      </div>
    </section>
  );
}
