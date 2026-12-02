'use client';

import { useEffect, useState } from 'react';
import { services, companyInfo } from '@/data';

const empty = { name: '', email: '', phone: '', company: '', service: '', message: '' };

export default function ContactPage() {
  const [formData, setFormData] = useState(empty);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Service pages link here with ?service=<slug> so the form arrives pre-filled.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    if (slug && services.some((s) => s.slug === slug)) setFormData((f) => ({ ...f, service: slug }));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const body = new FormData(e.currentTarget);
    body.append('access_key', 'b91cea72-beeb-455b-a34b-9cc43dc4250e');

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
      const data = await response.json();
      if (data.success) {
        setResult({ ok: true, text: 'Thanks, your request has been sent. We will reply within 24 hours.' });
        setFormData(empty);
      } else {
        setResult({ ok: false, text: `The form could not be sent. Please call ${companyInfo.phone.branch} or email ${companyInfo.email}.` });
      }
    } catch {
      setResult({ ok: false, text: `The form could not be sent. Check your connection, or call ${companyInfo.phone.branch}.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const { addresses, phone } = companyInfo;

  return (
    <>
      <section className="wrap pt-12 pb-12 md:pt-16">
        <h1 className="text-display-s">Contact us</h1>
        <p className="mt-4 text-lg text-muted max-w-[38rem]">
          Tell us about your site or order and we will reply with a quote within 24 hours. For anything urgent, call.
        </p>
      </section>

      <section className="desk"><div className="wrap py-16 md:py-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <aside className="space-y-8">
          <div>
            <h2 className="text-xl">Call or message</h2>
            <ul className="mt-3 space-y-1.5">
              <li><a href={`tel:${phone.branchTel}`} className="link num text-lg">{phone.branch}</a> <span className="text-muted text-[0.92rem]">orders and WhatsApp</span></li>
              <li><a href={`tel:${phone.mainTel}`} className="link num text-lg">{phone.main}</a> <span className="text-muted text-[0.92rem]">main office</span></li>
              <li><a href={`mailto:${companyInfo.email}`} className="link">{companyInfo.email}</a></li>
            </ul>
            <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-quiet mt-4">Message us on WhatsApp</a>
          </div>
          {[addresses.main, addresses.branch].map((a) => (
            <address key={a.label} className="not-italic">
              <h2 className="text-xl">{a.label}</h2>
              <p className="mt-2 text-muted">{a.street}<br />{a.locality}, Jammu and Kashmir {a.postalCode}</p>
              <a href={a.mapLink} target="_blank" rel="noopener noreferrer" className="link text-[0.95rem] mt-1 inline-block">Open in Google Maps</a>
            </address>
          ))}
          <div>
            <h2 className="text-xl">Hours</h2>
            <p className="mt-2 text-muted">{companyInfo.hours}<br />{companyInfo.emergency}</p>
          </div>
        </aside>

        <div className="sheet p-6 md:p-10">
          <h2>Request a quote</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="label">Your name</label>
                <input id="name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={handleChange} className="field" />
              </div>
              <div>
                <label htmlFor="company" className="label">Organisation <span className="font-normal text-muted">(optional)</span></label>
                <input id="company" name="company" type="text" autoComplete="organization" value={formData.company} onChange={handleChange} className="field" />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} className="field" />
              </div>
              <div>
                <label htmlFor="phone" className="label">Phone</label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={handleChange} className="field" />
              </div>
            </div>
            <div>
              <label htmlFor="service" className="label">What do you need?</label>
              <select id="service" name="service" required value={formData.service} onChange={handleChange} className="field">
                <option value="">Choose a service</option>
                {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                <option value="retail-products">Shop products</option>
                <option value="other">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="label">Details</label>
              <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange} className="field resize-y" placeholder="Site location and size, hours of cover, quantities, start date" />
            </div>

            {result && (
              <p role="status" className={`rounded-md px-4 py-3 text-[0.95rem] ${result.ok ? 'bg-paper-2 text-ink' : 'bg-paper-2 text-error font-semibold'}`}>{result.text}</p>
            )}

            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">
              {isSubmitting ? 'Sending…' : 'Send request'}
            </button>
          </form>
        </div>
      </div></section>
    </>
  );
}
