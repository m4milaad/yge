import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Business Services in Srinagar: Facility Management, Security, Cleaning',
  description:
    'All 15 business services from Yuva Global Enterprises: facility management, security guards, mechanized cleaning, manpower, catering, pest control, IT support and more. ISO 9001:2015 certified, Srinagar.',
  alternates: { canonical: '/business-solutions' },
  openGraph: {
    title: 'Business services | Yuva Global Enterprises, Srinagar',
    description: 'Facility management, security, cleaning, manpower and more for offices, institutions and government departments in Srinagar.',
    url: '/business-solutions',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
