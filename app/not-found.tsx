import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap py-24 md:py-32 max-w-2xl">
      <p className="font-display font-medium text-6xl text-muted">404</p>
      <h1 className="mt-4 text-3xl md:text-4xl">This page does not exist</h1>
      <p className="mt-4 text-lg text-muted">The link may be old, or the address may have a typo. These pages should get you where you were going.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/business-solutions" className="btn btn-quiet">Services</Link>
        <Link href="/shop/all" className="btn btn-quiet">Shop</Link>
      </div>
    </section>
  );
}
