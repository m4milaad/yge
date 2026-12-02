import { services, companyInfo, companyFaqs, SITE_URL } from '@/data';

export const dynamic = 'force-static';

// Plain-text summary for AI assistants and answer engines (llmstxt.org format), built from the same data as the site.
export function GET() {
  const { addresses, phone } = companyInfo;
  const body = `# ${companyInfo.name}

> ${companyInfo.description}

Short name: YGE. Motto: "${companyInfo.tagline}"

## Contact
- Main office: ${addresses.main.street}, Srinagar, Jammu and Kashmir ${addresses.main.postalCode}. Phone ${phone.main}
- Branch office: ${addresses.branch.street}, Srinagar, Jammu and Kashmir ${addresses.branch.postalCode}. Phone ${phone.branch} (also WhatsApp)
- Email: ${companyInfo.email}
- Hours: ${companyInfo.hours} ${companyInfo.emergency}
- Quote requests: ${SITE_URL}/contact (reply within 24 hours)

## Certifications and registrations
${companyInfo.credentials.map((c) => `- ${c.name}: ${c.detail}`).join('\n')}

## Services
${services.map((s) => `- [${s.title}](${SITE_URL}${s.link}): ${s.description}`).join('\n')}

## Shop
- [All products](${SITE_URL}/shop/all): stationery, office essentials and school supplies, with cash on delivery or online payment.
- [Bulk and government orders](${SITE_URL}/services/general-order-supplies): bulk rates for offices and schools; government buyers can order through GeM.

## Common questions
${companyFaqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
