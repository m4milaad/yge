'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { services, companyInfo } from '@/data';
import CartPanel from './CartPanel';
import SearchModal from './SearchModal';

const shopLinks = [
  { label: 'Stationery', href: '/shop/stationery' },
  { label: 'Office essentials', href: '/shop/office-essentials' },
  { label: 'School supplies', href: '/shop/school-supplies' },
  { label: 'All products', href: '/shop/all' },
];

const Chevron = () => (
  <svg className="w-3.5 h-3.5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
);

export default function Header() {
  const [dropdown,setDropdown] = useState<'services'|'shop'|null>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const hoverMenu = (name: 'services' | 'shop') => {
    window.clearTimeout(leaveTimer.current);
    setDropdown(name);
  };
  const leaveMenu = (name: 'services' | 'shop') => {
    window.clearTimeout(leaveTimer.current);
    leaveTimer.current = window.setTimeout(() => setDropdown(current => current === name ? null : current), 160);
  };
  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!dropdown) return;
    const dismiss = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setDropdown(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setDropdown(null);
      }
    };
    const close = () => setDropdown(null);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    window.addEventListener('popstate', close);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('popstate', close);
    };
  }, [dropdown]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // null until the script runs: then the nav knows the scroll position and may hide one of its two actions.
  const [scrolled, setScrolled] = useState<boolean | null>(null);
  const { cartCount } = useCart();

  // The quote button slides into the nav once the visitor is past the first screen.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navItem = 'flex items-center gap-1.5 px-3.5 min-h-10 rounded-full text-[0.95rem] font-medium text-ink hover:bg-paper-2 transition-colors';

  return (
    <>
    <header className="sticky top-0 z-50 py-3 pointer-events-none">
      <div className="wrap">
      <div className="pointer-events-auto flex h-16 items-center gap-6 rounded-full bg-cotton/90 backdrop-blur-md border border-rule pl-5 pr-2 shadow-[var(--shadow-stock)]">
        <Link href="/" className="shrink-0" aria-label="Yuva Global Enterprises, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/yge-horizontal.svg" alt="" width={600} height={144} className="h-9 sm:h-10 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 mx-auto" aria-label="Main" ref={nav} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setDropdown(null)}} onClick={e=>{if((e.target as Element).closest('a'))setDropdown(null)}}>
          <div className="dropdown relative" onPointerEnter={e => { if (e.pointerType === 'mouse') hoverMenu('services'); }} onPointerLeave={e => { if (e.pointerType === 'mouse') leaveMenu('services'); }}>
            <button type="button" className={navItem} aria-controls="services-links" aria-expanded={dropdown==='services'} onClick={()=>setDropdown(current=>current==='services'?null:'services')}>Services <Chevron /></button>
            <div id="services-links" hidden={dropdown!=='services'} className="dropdown-menu absolute right-0 top-full pt-3 w-[36rem]">
              <div className="sheet p-3 grid grid-cols-2 gap-x-2">
                {services.map((s) => (
                  <Link key={s.slug} href={s.link} className="rounded-xl px-3 py-2 text-[0.95rem] hover:bg-paper-2">
                    {s.title}
                  </Link>
                ))}
                <Link href="/business-solutions" className="col-span-2 mt-2 border-t border-rule px-3 pt-3 pb-1 link">
                  Overview of all services
                </Link>
              </div>
            </div>
          </div>
          <div className="dropdown relative" onPointerEnter={e => { if (e.pointerType === 'mouse') hoverMenu('shop'); }} onPointerLeave={e => { if (e.pointerType === 'mouse') leaveMenu('shop'); }}>
            <button type="button" className={navItem} aria-controls="shop-links" aria-expanded={dropdown==='shop'} onClick={()=>setDropdown(current=>current==='shop'?null:'shop')}>Shop <Chevron /></button>
            <div id="shop-links" hidden={dropdown!=='shop'} className="dropdown-menu absolute left-0 top-full pt-3 w-60">
              <div className="sheet p-2 flex flex-col">
                {shopLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-xl px-3 py-2 text-[0.95rem] hover:bg-paper-2">{l.label}</Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/#about" className={navItem}>About</Link>
          <Link href="/contact" className={navItem}>Contact</Link>
        </nav>

        <div className="flex items-center gap-1 ml-auto lg:ml-0 shrink-0">
          <button onClick={() => setSearchOpen(true)} className="icon-btn" aria-label="Search">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </button>
          <button onClick={() => setCartOpen(true)} className="icon-btn relative" aria-label={`Cart, ${cartCount} items`}>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.3" /><circle cx="18" cy="20" r="1.3" /></svg>
            {cartCount > 0 && (
              <span className="num absolute top-1 right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-board text-board-type text-[0.72rem] font-semibold grid place-items-center">{cartCount}</span>
            )}
          </button>
          <div className={`hidden md:grid ml-1 items-center justify-items-end [&>*]:col-start-1 [&>*]:row-start-1 ${scrolled !== null ? 'js' : ''}`}>
            <a href={`tel:${companyInfo.phone.branchTel}`} className="nav-cta btn btn-quiet num" data-show={!scrolled} tabIndex={scrolled ? -1 : 0} aria-hidden={!!scrolled}>{companyInfo.phone.branch}</a>
            {scrolled !== null && <Link href="/contact" className="nav-cta btn btn-primary" data-show={scrolled} tabIndex={scrolled ? 0 : -1} aria-hidden={!scrolled}>Request a quote</Link>}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="icon-btn lg:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden pointer-events-auto fixed inset-x-0 top-[5.5rem] bottom-0 bg-paper overflow-y-auto border-t border-rule" style={{ overscrollBehavior: 'contain' }}>
          <nav className="wrap py-6 flex flex-col gap-8" aria-label="Mobile" onClick={(e) => (e.target as HTMLElement).closest('a') && setMenuOpen(false)}>
            <div>
              <h2 className="text-sm font-medium text-muted mb-2 tracking-normal">Services</h2>
              <ul className="register sm:grid sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}><Link href={s.link} className="block py-3 text-[1.05rem]">{s.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-medium text-muted mb-2 tracking-normal">Shop</h2>
              <ul className="register">
                {shopLinks.map((l) => (
                  <li key={l.href}><Link href={l.href} className="block py-3 text-[1.05rem]">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/#about" className="text-[1.05rem] py-1">About us</Link>
              <Link href="/login" className="text-[1.05rem] py-1">Sign in</Link>
              <Link href="/contact" className="btn btn-primary mt-2">Request a quote</Link>
              <a href={`tel:${companyInfo.phone.branchTel}`} className="btn btn-quiet">Call {companyInfo.phone.branch}</a>
            </div>
          </nav>
        </div>
      )}

    </header>
    {/* Outside the header: its pointer-events-none would swallow clicks in these overlays. */}
    <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
