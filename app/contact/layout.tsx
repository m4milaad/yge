import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us and Get a Quote',
  description:
    'Call +91 97963 33322 or 0194-3559824, WhatsApp or email Yuva Global Enterprises for a quote on facility services or bulk supplies. Offices in Rainawari and Nowgam, Srinagar.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Yuva Global Enterprises, Srinagar',
    description: 'Get a quote for facility services or bulk supplies. We reply within 24 hours.',
    url: '/contact',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
