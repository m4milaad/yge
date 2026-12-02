import type { Metadata } from 'next';
import Link from 'next/link';
import { services, getService, companyInfo, SITE_URL } from '@/data';
import { JsonLd, ORG_ID, breadcrumbs, faqPage } from './JsonLd';
import BuildingPlan, { zoneFor } from './BuildingPlan';

export function serviceMetadata(slug: string): Metadata {
  const s = getService(slug);
  return {
    title: `${s.title} in Srinagar`,
    description: `${s.description} From Yuva Global Enterprises, ISO 9001:2015 certified, Srinagar.`,
    alternates: { canonical: s.link },
    openGraph: { title: `${s.title} in Srinagar | Yuva Global Enterprises`, description: s.description, url: s.link },
  };
}

export default function ServicePageLayout({ slug }: { slug: string }) {
  const s = getService(slug);
  const others = services.filter((o) => o.slug !== slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.title,
          serviceType: s.title,
          description: `${s.description} ${s.intro}`,
          url: `${SITE_URL}${s.link}`,
          provider: { '@id': ORG_ID },
          areaServed: { '@type': 'City', name: 'Srinagar' },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${s.title} scope`,
            itemListElement: s.scope.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
          },
        }}
      />
      <JsonLd data={breadcrumbs([{ name: 'Services', path: '/business-solutions' }, { name: s.title, path: s.link }])} />
      <JsonLd data={faqPage(s.faq)} />

      {/* Hero: the blueprint panel with this service's part of the site lit, pulled up under the floating nav */}
      <section className="plan-panel -mt-[5.5rem] rounded-b-[var(--radius-sheet)] overflow-hidden">
        <div className="wrap pt-[7rem] pb-10 md:pb-14 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-[0.9rem] text-ink-2">
              <Link href="/" className="hover:underline">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/business-solutions" className="hover:underline">Services</Link>
            </nav>
            <h1 className="hero-h1 mt-6 max-w-[16ch]">{s.title}</h1>
            <p className="mt-6 text-lg text-ink-2 max-w-[40rem]">{s.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact?service=${s.slug}`} className="btn btn-primary">Request a quote</Link>
              <a href={`tel:${companyInfo.phone.branchTel}`} className="btn btn-quiet num">Call {companyInfo.phone.branch}</a>
            </div>
          </div>
          <BuildingPlan active={zoneFor(s.slug)} label={`Site plan with the part ${s.title.toLowerCase()} covers highlighted`} className="max-w-[36rem] justify-self-center" />
        </div>
      </section>

      <section>
        <div className="wrap section grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <h2>What the service covers</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-8">
              {s.scope.map((item) => (
                <li key={item} className="flex gap-3 py-3 border-b border-rule">
                  <svg className="w-5 h-5 mt-0.5 shrink-0 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:border-l lg:border-rule lg:pl-12">
            <h2>Why clients choose us</h2>
            <ul className="mt-6 space-y-3">
              {s.strengths.map((item) => (
                <li key={item} className="pl-4 border-l-2 border-ink">{item}</li>
              ))}
            </ul>
            <p className="mt-8 text-[0.95rem] text-muted">{companyInfo.hours} {companyInfo.emergency}</p>
          </aside>
        </div>
      </section>

      <section className="wrap section border-t border-rule grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2>Questions about {s.title.toLowerCase()}</h2>
        <div className="divide-y divide-rule border-y border-rule">
          {s.faq.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="text-[1.2rem]">{f.q}</h3>
              <p className="mt-2 text-muted max-w-[62ch]">{f.a}</p>
            </div>
          ))}
          <div className="py-5">
            <h3 className="text-[1.2rem]">How do I get a quote for {s.title.toLowerCase()}?</h3>
            <p className="mt-2 text-muted max-w-[62ch]">
              Call {companyInfo.phone.branch} or {companyInfo.phone.main}, message us on WhatsApp, or use the <Link href={`/contact?service=${s.slug}`} className="link">quote form</Link>. We reply within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="desk">
        <div className="wrap section">
          <h2>Other services</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={o.link} className="stock block h-full p-6 group">
                  <span className="font-semibold text-lg group-hover:underline underline-offset-4">{o.title}</span>
                  <span className="block text-[0.92rem] text-muted mt-1">{o.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
