import { Fragment } from 'react';
import Link from 'next/link';
import BusinessNews from '@/components/BusinessNews';
import Statement from '@/components/Statement';
import ProductCard from '@/components/ProductCard';
import { JsonLd, faqPage } from '@/components/JsonLd';
import { services, featuredProducts, companyInfo, companyFaqs } from '@/data';

const steps = [
  { title: 'Request', text: 'Tell us the site, its size and the services you need.' },
  { title: 'Site visit', text: 'We walk the site with you and note what it takes.' },
  { title: 'Quotation', text: 'You get a written quote with staff numbers and scope.' },
  { title: 'Work order', text: 'Once you sign, we deploy the team and one supervisor answers to you.' },
];

const headline = 'Facility services and supplies for Srinagar';

export default function Home() {
  const { addresses, phone } = companyInfo;
  return (
    <>
      <JsonLd data={faqPage(companyFaqs)} />

      {/* Hero, statement and forest panel: frames stacked on the forest, pulled up under the floating nav. */}
      <section className="board -mt-[5.5rem] pt-[6.75rem] pb-12 md:pb-20">
        <div className="wrap">
          <div className="sheet glow stack-card flex flex-col justify-between gap-10 px-6 pt-10 pb-6 sm:px-12 sm:pt-14 sm:pb-10">
            <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
              <div className="min-w-0">
                <h1 className="max-w-[16ch]" aria-label={headline}>
                  {headline.split(' ').map((w, i) => (
                    <Fragment key={i}><span aria-hidden="true" className="word" style={{ ['--i' as string]: i }}>{w}</span>{' '}</Fragment>
                  ))}
                </h1>
                <p className="lead mt-6 text-muted rise" style={{ ['--d' as string]: '650ms' }}>Guards, cleaners, site staff and stationery from one ISO certified company.</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/yge-primary.svg" alt="Yuva Global Enterprises seal" width={136} height={136} className="rise order-first md:order-none w-[120px] h-[120px] md:w-[136px] md:h-[136px]" style={{ ['--d' as string]: '300ms' }} />
            </div>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-end rise" style={{ ['--d' as string]: '850ms' }}>
              <div>
                <p className="text-muted mb-5 max-w-[30ch]">Registered with the bodies that government and institutional buyers check.</p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/contact" className="btn btn-primary">Request a quote</Link>
                  <a href={`tel:${phone.mainTel}`} className="btn btn-quiet num">Call {phone.main}</a>
                </div>
              </div>
              <dl className="grid-hair grid-cols-2 sm:grid-cols-3">
                {companyInfo.credentials.map((c) => (
                  <div key={c.name} className="flex flex-col-reverse justify-end gap-1 px-5 py-4 min-h-[5.5rem]">
                    <dt className="text-sm text-muted">{c.detail}</dt>
                    <dd className="font-medium tracking-tight">{c.name}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <Statement text="We staff and run the services that keep offices, institutions and government departments in Srinagar working, and we keep them stocked with the supplies they use every day." />

          {/* The forest split panel: what the firm is, beside the seal. */}
          <section id="about" className="panel-dark grid lg:grid-cols-2 scroll-mt-24" aria-labelledby="about-h">
            <div className="p-8 sm:p-12 flex flex-col gap-10">
              <div>
                <h2 id="about-h">A Srinagar firm, registered and certified</h2>
                <p className="mt-5 text-board-muted max-w-[46ch] text-lg">
                  Facility services for offices, institutions and government departments, run by the same team that supplies them.
                </p>
              </div>
              <dl className="register border-t border-board-type/15">
                {companyInfo.stats.map((s) => (
                  <div key={s.label} className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-6 py-5">
                    <dd className="num text-3xl font-medium tracking-tight">{s.value}</dd>
                    <dt className="text-board-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="board glow glow-soft relative min-h-[22rem] grid place-items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/yge-reversed.svg" alt="" width={280} height={280} className="w-[200px] h-[200px] sm:w-[280px] sm:h-[280px]" />
            </div>
          </section>
        </div>
      </section>

      {/* The services, one hairline panel */}
      <section className="section wrap" aria-labelledby="services-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="services-h">{services.length} services, one contract</h2>
            <p className="lead mt-5 text-muted">Hire one service for a single building, or hand us the whole site.</p>
          </div>
          <Link href="/business-solutions" className="btn btn-quiet">Compare all services</Link>
        </div>
        <ul className="grid-hair mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={s.link} className="group flex h-full gap-4 p-6 transition-colors hover:bg-paper">
                <span className="tile shrink-0">{s.icon}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-medium tracking-tight group-hover:underline underline-offset-4 decoration-1">{s.title}</span>
                  <span className="mt-1 block text-[0.95rem] text-muted">{s.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How a contract starts: a real sequence, so it is numbered */}
      <section className="desk section" aria-labelledby="steps-h">
        <div className="wrap">
          <h2 id="steps-h">How a contract starts</h2>
          <ol className="grid-hair mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="p-7 flex flex-col gap-3 min-h-[14rem]">
                <span className="num grid place-items-center w-9 h-9 rounded-full bg-ink text-board-type text-sm font-medium">{i + 1}</span>
                <h3 className="mt-6">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* From the shop */}
      <section className="section wrap" aria-labelledby="shop-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="shop-h">Stationery for offices and schools</h2>
          <Link href="/shop/all" className="link">See all products</Link>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Questions: answers written to be quoted by search and AI assistants */}
      <section id="faq" className="section wrap border-t border-rule" aria-labelledby="faq-h">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="faq-h">Questions buyers ask</h2>
          <div className="register border-y border-rule">
            {companyFaqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="mt-0.5 text-2xl leading-none text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-6 text-muted max-w-[62ch]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BusinessNews />

      {/* Close: the frame again, now holding the two offices */}
      <section className="board pt-[var(--section-gap-s)]" aria-labelledby="close-h">
        <div className="wrap">
          <div className="sheet glow glow-soft px-6 py-10 sm:px-12 sm:py-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16 lg:items-end">
            <div>
              <h2 id="close-h">Tell us what your site needs</h2>
              <p className="lead mt-5 text-muted">We reply to quote requests within 24 hours.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-primary">Request a quote</Link>
                <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">WhatsApp us</a>
              </div>
            </div>
            <div className="grid-hair sm:grid-cols-2">
              {[{ a: addresses.main, tel: phone.mainTel }, { a: addresses.branch, tel: phone.branchTel }].map(({ a, tel }) => (
                <address key={a.label} className="not-italic p-6 flex flex-col gap-2">
                  <h3>{a.label}</h3>
                  <p className="text-muted">{a.street}, {a.locality} {a.postalCode}</p>
                  <a href={`tel:${tel}`} className="link num mt-3">{a.phone}</a>
                  <a href={`mailto:${companyInfo.email}`} className="link">{companyInfo.email}</a>
                  <a href={a.mapLink} target="_blank" rel="noopener noreferrer" className="text-muted underline underline-offset-4 mt-auto pt-3">Open in Google Maps</a>
                </address>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
