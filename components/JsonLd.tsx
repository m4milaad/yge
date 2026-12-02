import { SITE_URL, companyInfo } from '@/data/company';

export function JsonLd({ data }: { data: object }) {
  // Escape "<" so content can't close the script tag early.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const ORG_ID = `${SITE_URL}/#organization`;

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const organization = (serviceNames: string[]) => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': ORG_ID,
  name: companyInfo.name,
  alternateName: ['YGE', 'YGE Srinagar', 'Yuva Global Enterprises Srinagar'],
  slogan: companyInfo.tagline,
  description: companyInfo.description,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/yge-primary.svg`,
  image: `${SITE_URL}/brand/yge-primary.png`,
  email: companyInfo.email,
  telephone: companyInfo.phone.branchTel,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: companyInfo.addresses.main.street,
    addressLocality: 'Srinagar',
    addressRegion: 'Jammu and Kashmir',
    postalCode: companyInfo.addresses.main.postalCode,
    addressCountry: 'IN',
  },
  hasMap: companyInfo.addresses.main.mapLink,
  department: {
    '@type': 'LocalBusiness',
    name: `${companyInfo.name}, Nowgam branch`,
    telephone: companyInfo.phone.branchTel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.addresses.branch.street,
      addressLocality: 'Srinagar',
      addressRegion: 'Jammu and Kashmir',
      postalCode: companyInfo.addresses.branch.postalCode,
      addressCountry: 'IN',
    },
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '18:00',
  },
  areaServed: [
    { '@type': 'City', name: 'Srinagar' },
    { '@type': 'AdministrativeArea', name: 'Jammu and Kashmir' },
  ],
  contactPoint: [
    { '@type': 'ContactPoint', telephone: companyInfo.phone.branchTel, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['English', 'Hindi', 'Urdu'] },
    { '@type': 'ContactPoint', telephone: companyInfo.phone.branchTel, contactType: 'sales', areaServed: 'IN' },
  ],
  hasCredential: companyInfo.credentials.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: `${c.name}: ${c.detail}` })),
  knowsAbout: serviceNames,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Business services and supplies',
    itemListElement: serviceNames.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
  sameAs: [companyInfo.whatsapp],
});
