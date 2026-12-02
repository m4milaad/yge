import Link from 'next/link';
import BusinessNews from '@/components/BusinessNews';
import BuildingPlan from '@/components/BuildingPlan';
import ServicesPlan from '@/components/ServicesPlan';
import ProductCard from '@/components/ProductCard';
import { JsonLd, faqPage } from '@/components/JsonLd';
import { services, featuredProducts, companyInfo, companyFaqs } from '@/data';

const steps = [
  { title: 'Request', text: 'Tell us the site, its size and the services you need.' },
  { title: 'Site visit', text: 'We walk the site with you and note what it takes.' },
  { title: 'Quotation', text: 'You get a written quote with staff numbers and scope.' },
  { title: 'Work order', text: 'Once you sign, we deploy the team and one supervisor answers to you.' },
];


export default function Home() {
  const { addresses, phone, stats } = companyInfo;
  const serviceItems = services.map(({ slug, title, description, link }) => ({ slug, title, description, link }));

  return (
    <>
      <JsonLd data={faqPage(companyFaqs)} />

      {/* Hero: the company's name set huge, the site it runs drawn in front of it. Pulled up under the floating nav. */}
      <section className="plan-panel -mt-[5.5rem] rounded-b-[var(--radius-sheet)] overflow-x-clip">
        <div className="wrap pt-[6.5rem] pb-8 md:pb-10">
          <svg className="block w-full select-none" viewBox="0 0 1000 124" aria-hidden="true">
            <text x="500" y="102" textAnchor="middle" textLength="980" lengthAdjust="spacingAndGlyphs"
              fontSize="116" fontWeight="600" fontStretch="125%" fontFamily="var(--font-display)" fill="currentColor">
              YUVA GLOBAL
            </text>
          </svg>

          <div className="relative grid gap-3 sm:gap-6 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-center">
            <div className="order-2 lg:order-1 pb-2 lg:pt-10">
              <h1 className="hero-h1 mt-4 rise" style={{ ['--d' as string]: '650ms' }}>Facility services and supplies for Srinagar</h1>
              <div className="mt-7 flex flex-wrap gap-3 rise" style={{ ['--d' as string]: '800ms' }}>
                <Link href="/contact" className="btn btn-primary">Request a quote</Link>
                <a href={`tel:${phone.mainTel}`} className="btn btn-quiet num">Call {phone.main}</a>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-3 max-w-md rise" style={{ ['--d' as string]: '950ms' }}>
                {[stats[0], stats[2]].map((s) => (
                  <div key={s.label} className="glass flex flex-col-reverse gap-1 p-4">
                    <dt className="text-sm text-muted">{s.label}</dt>
                    <dd className="num text-2xl font-semibold [font-stretch:125%] tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="order-1 lg:order-2 relative w-[min(100%,34rem)] max-lg:max-h-[40svh] justify-self-center lg:w-full lg:max-w-[42rem] lg:justify-self-end">
              <BuildingPlan draw className="block max-lg:max-h-[40svh]" label="Line drawing of an office site: a four-storey block, an event hall, a gate booth, a delivery van and the grounds" />
            </div>
          </div>
        </div>
      </section>

      {/* Why buyers pick YGE */}
      <section className="section wrap" aria-labelledby="why-h">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="why-h" className="tag self-start">Why buyers pick YGE</h2>
          <div>
            <p className="opener">
              One contract covers the guards, cleaners, canteen and site staff your building needs, and the supplies it runs on.{' '}
              <span className="soft">One supervisor answers to you, and we are registered on GeM, so government departments can order from us directly.</span>
            </p>
            <Link href="/contact" className="btn btn-primary mt-8">Request a quote</Link>
          </div>
        </div>
        <dl className="grid-hair mt-16 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {companyInfo.credentials.map((c) => (
            <div key={c.name} className="flex flex-col-reverse justify-end gap-2 p-5 min-h-[8.5rem]">
              <dt className="text-sm text-muted">{c.detail}</dt>
              <dd className="text-lg font-semibold [font-stretch:115%] tracking-tight leading-tight">{c.name}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* The services, on the site plan */}
      <section className="section wrap pt-0" aria-labelledby="services-h">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 mb-12">
          <h2 id="services-h" className="tag self-start">{services.length} services, one site</h2>
          <p className="opener">
            Every part of the building you hand over has a service behind it.{' '}
            <span className="soft">Hire one, or give us the whole site under a single contract.</span>
          </p>
        </div>
        <ServicesPlan items={serviceItems} />
        <Link href="/business-solutions" className="btn btn-quiet mt-10">Compare all services</Link>
      </section>

      {/* How a contract starts: a real sequence, on a snap rail */}
      <section className="desk section rounded-t-[var(--radius-sheet)]" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 mb-12">
            <h2 id="steps-h" className="tag self-start">How a contract starts</h2>
            <p className="opener">
              From your first call to a team on site, in four steps.{' '}
              <span className="soft">You see the scope and the staff numbers in writing before you sign.</span>
            </p>
          </div>
          <ol className="rail" aria-label="Steps">
            {steps.map((s, i) => (
              <li key={s.title} className="stock grid gap-6 p-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] min-h-[18rem]">
                <div className="plan-panel rounded-[18px] grid place-items-center min-h-[10rem]">
                  <span className="num text-[6rem] leading-none font-semibold [font-stretch:125%] tracking-tighter">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="p-3 sm:p-5 flex flex-col">
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-auto pt-8 text-muted max-w-[40ch]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">Scroll sideways for all four steps.</p>
        </div>
      </section>

      {/* From the shop */}
      <section className="section wrap" aria-labelledby="shop-h">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 mb-12">
          <h2 id="shop-h" className="tag self-start">Stationery for offices and schools</h2>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="opener">
              The same team keeps your offices stocked.{' '}
              <span className="soft">Order online, or send us a bulk list.</span>
            </p>
            <Link href="/shop/all" className="btn btn-quiet">See all products</Link>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Questions: answers written to be quoted by search and AI assistants */}
      <section id="faq" className="section wrap border-t border-rule" aria-labelledby="faq-h">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="faq-h" className="tag self-start">Questions buyers ask</h2>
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

      {/* Close: graphite band with the two offices, running into the footer */}
      <section id="about" className="board rounded-t-[var(--radius-sheet)] pt-[var(--section-gap-s)] pb-16 scroll-mt-24" aria-labelledby="close-h">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <h2 id="close-h">Tell us what your site needs</h2>
            <p className="lead mt-5 text-board-muted">A Srinagar firm, registered and certified. We reply to quote requests within 24 hours.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Request a quote</Link>
              <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">WhatsApp us</a>
            </div>
          </div>
          <div className="grid-hair sm:grid-cols-2 self-start">
            {[{ a: addresses.main, tel: phone.mainTel }, { a: addresses.branch, tel: phone.branchTel }].map(({ a, tel }) => (
              <address key={a.label} className="not-italic p-6 flex flex-col gap-2">
                <h3>{a.label}</h3>
                <p className="text-board-muted">{a.street}, {a.locality} {a.postalCode}</p>
                <a href={`tel:${tel}`} className="link num mt-3">{a.phone}</a>
                <a href={`mailto:${companyInfo.email}`} className="link">{companyInfo.email}</a>
                <a href={a.mapLink} target="_blank" rel="noopener noreferrer" className="text-board-muted underline underline-offset-4 mt-auto pt-3">Open in Google Maps</a>
              </address>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
