import Link from 'next/link';
import { services, companyInfo } from '@/data';

// Colophon block: the seal and the company's particulars, set like the foot of a letterhead.
export default function Footer() {
  const { addresses, phone } = companyInfo;
  const year = new Date().getFullYear();
  return (
    <footer className="board mt-auto">
      <div className="wrap py-20 grid gap-14 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/yge-reversed.svg" alt="Yuva Global Enterprises seal" width={140} height={140} className="w-[140px] h-[140px]" />

        <div className="grid gap-12">
          <p className="max-w-[60ch] text-lg leading-relaxed">
            Yuva Global Enterprises, {addresses.main.street}, {addresses.main.locality} {addresses.main.postalCode}.
            Branch at {addresses.branch.street}, {addresses.branch.locality} {addresses.branch.postalCode}.
            {' '}Telephone <a href={`tel:${phone.mainTel}`} className="link num">{phone.main}</a> and{' '}
            <a href={`tel:${phone.branchTel}`} className="link num">{phone.branch}</a>, email{' '}
            <a href={`mailto:${companyInfo.email}`} className="link">{companyInfo.email}</a>.
          </p>

          <div className="grid gap-10 sm:grid-cols-3 text-board-muted">
            <div>
              <h2 className="text-base font-medium text-board-type tracking-normal mb-3">Services</h2>
              <ul className="space-y-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s.slug}><Link href={s.link} className="hover:text-board-type">{s.title}</Link></li>
                ))}
                <li><Link href="/business-solutions" className="link">All {services.length} services</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-base font-medium text-board-type tracking-normal mb-3">Shop</h2>
              <ul className="space-y-2">
                <li><Link href="/shop/stationery" className="hover:text-board-type">Stationery</Link></li>
                <li><Link href="/shop/office-essentials" className="hover:text-board-type">Office essentials</Link></li>
                <li><Link href="/shop/school-supplies" className="hover:text-board-type">School supplies</Link></li>
                <li><Link href="/shop/all" className="hover:text-board-type">All products</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="text-base font-medium text-board-type tracking-normal mb-3">Company</h2>
              <ul className="space-y-2">
                <li><Link href="/#about" className="hover:text-board-type">About us</Link></li>
                <li><Link href="/#faq" className="hover:text-board-type">Questions</Link></li>
                <li><Link href="/contact" className="hover:text-board-type">Contact</Link></li>
                <li><a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-board-type">WhatsApp</a></li>
              </ul>
            </div>
          </div>

          <p className="text-sm text-board-muted">{companyInfo.credentials.map((c) => c.name).join(', ')}. {companyInfo.hours}</p>
        </div>
      </div>

      <div className="border-t border-board-type/15">
        <div className="wrap py-5 flex flex-col sm:flex-row gap-2 justify-between text-sm text-board-muted">
          <p>© {year} Yuva Global Enterprises.</p>
          <p>Website by <a href="https://m4milaad.github.io/" target="_blank" rel="noopener noreferrer" className="hover:text-board-type underline underline-offset-2">Milad Ajaz Bhat</a></p>
        </div>
      </div>
    </footer>
  );
}
