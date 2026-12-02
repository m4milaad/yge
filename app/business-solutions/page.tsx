import Link from 'next/link';
import { services, companyInfo } from '@/data';
import { JsonLd, breadcrumbs } from '@/components/JsonLd';
import { SITE_URL } from '@/data/company';

export default function BusinessSolutions() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Services', path: '/business-solutions' }])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Business services from Yuva Global Enterprises',
          itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE_URL}${s.link}` })),
        }}
      />

      <section className="wrap pt-12 pb-14 md:pt-16 md:pb-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h1 className="text-display-s">Business services</h1>
          <p className="mt-5 text-lg text-muted max-w-[40rem]">
            {services.length} services you can contract one at a time, or combine under a single agreement with one point of contact at YGE.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/contact" className="btn btn-primary">Request a quote</Link>
          <a href={`tel:${companyInfo.phone.branchTel}`} className="btn btn-quiet num">Call {companyInfo.phone.branch}</a>
        </div>
      </section>

      <section className="desk section">
        <ul className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={s.link} className="stock flex flex-col h-full p-6 md:p-8 group">
                <span className="w-10 h-10 rounded-md bg-paper-2 text-ink grid place-items-center [&_svg]:w-5 [&_svg]:h-5">{s.icon}</span>
                <h2 className="mt-5 text-title group-hover:underline underline-offset-4 decoration-1">{s.title}</h2>
                <p className="mt-2 text-[0.95rem] text-muted grow">{s.description}</p>
                <p className="mt-4 text-[0.88rem] text-muted">{s.features.join(', ')}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section grid gap-12 lg:grid-cols-2">
        <div>
          <h2>How a contract starts</h2>
          <p className="mt-4 text-muted max-w-md">The steps are the same whether you need one service or several.</p>
        </div>
        <ol className="space-y-6">
          {[
            ['You tell us what you need', 'Call, WhatsApp or send the quote form with the site and the services you have in mind.'],
            ['We visit the site', 'We walk the building with you and note the hours, area and staffing it needs.'],
            ['You get a written quote', 'Scope, staffing and monthly cost, in writing, so you can compare or take it to your purchase committee.'],
            ['Staff start work', 'We deploy the team and give you one contact for anything that comes up.'],
          ].map(([t, d], i) => (
            <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4">
              <span className="num font-semibold text-2xl text-muted">{i + 1}</span>
              <div>
                <h3 className="text-xl">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="board">
        <div className="wrap py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-semibold text-2xl max-w-xl">Buying for a government department? We are a registered seller on GeM.</p>
          <Link href="/contact" className="btn btn-on-dark">Ask about GeM orders</Link>
        </div>
      </section>
    </>
  );
}
