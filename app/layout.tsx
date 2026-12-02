import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/context/CartContext';
import { JsonLd, organization } from '@/components/JsonLd';
import { SITE_URL, services } from '@/data';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });

const description =
  'Facility management, security guards, mechanized cleaning, manpower and bulk office supplies in Srinagar, J&K. ISO 9001:2015 certified and registered on GeM.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Yuva Global Enterprises (YGE) | Facility Services & Office Supplies in Srinagar',
    template: '%s | Yuva Global Enterprises, Srinagar',
  },
  description,
  applicationName: 'Yuva Global Enterprises',
  authors: [{ name: 'Yuva Global Enterprises' }],
  creator: 'Yuva Global Enterprises',
  publisher: 'Yuva Global Enterprises',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Yuva Global Enterprises',
    title: 'Yuva Global Enterprises | Facility Services & Office Supplies, Srinagar',
    description,
    images: [{ url: '/brand/yge-primary.png', width: 1024, height: 1024, alt: 'Yuva Global Enterprises seal' }],
  },
  twitter: {
    card: 'summary',
    title: 'Yuva Global Enterprises | Facility Services & Office Supplies, Srinagar',
    description,
    images: ['/brand/yge-primary.png'],
  },
  icons: { apple: '/brand/yge-primary.png' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: { google: 'GW9Ba-M9lvS4Ec5McXXwXuvWRsOL5zKjuwnqdg5vL-k' },
  category: 'Business Services',
  other: { 'geo.region': 'IN-JK', 'geo.placename': 'Srinagar' },
};

export const viewport: Viewport = { themeColor: '#F5F3EE' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={archivo.variable}>
      <body className="min-h-screen flex flex-col">
        <JsonLd data={organization(services.map((s) => s.title))} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-cotton focus:px-4 focus:py-2 focus:rounded-lg">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          <main id="main" className="grow">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
